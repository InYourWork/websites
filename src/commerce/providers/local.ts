import { readSaved, save } from "../../content/storage";
import catalog from "../../data/catalog.json";
import type { CommerceProvider, AddLineInput } from "../provider";
import type {
  Cart,
  CartLine,
  CheckoutResult,
  Money,
  OptionDef,
  Product,
} from "../types";
import { CommerceError } from "../types";

/** Base currency of this catalog. / 本目录基准币种。 */
const BASE: Money["code"] = "USD";
const MAX_QTY = 9;
const DESC_SUFFIX: string = catalog.descSuffix;

/** Map option groups to stable keys. / 将选项组映射为稳定键。 */
const OPTION_KEYS: Record<string, string> = {
  Paper: "paper",
  Size: "size",
  Signature: "signature",
  Frame: "frame",
};

function buildProducts(): Product[] {
  const opts = catalog.opts as unknown as Record<string, string[]>;
  const options: OptionDef[] = Object.keys(opts).map((rawKey) => ({
    key: OPTION_KEYS[rawKey] ?? rawKey.toLowerCase(),
    label: rawKey,
    values: opts[rawKey],
  }));
  return catalog.prints.map((p, i) => ({
    id: String(i),
    title: p.t,
    artist: p.a,
    year: p.y,
    description: p.d + DESC_SUFFIX,
    price: { amount: p.p, code: BASE },
    options,
    selects: ["paper", "size", "signature", "frame"],
    raw: { artworkIndex: i },
  }));
}

/**
 * Local demo with validated selection snapshots persisted per site.
 * 按站点保存经校验的规格快照；不创建订单或收取付款。
 */
export class LocalCommerceProvider implements CommerceProvider {
  readonly id = "local";
  readonly label = "Local catalog (demo)";
  readonly ready = true;

  private readonly products = buildProducts();
  private readonly carts = new Map<string, Cart>();
  private seq = 0;

  private product(id: string): Product | undefined {
    return this.products.find((p) => p.id === id);
  }

  async listProducts(): Promise<Product[]> {
    return this.products.map((p) => ({ ...p }));
  }

  async getProduct(id: string): Promise<Product | null> {
    const p = this.product(id);
    return p ? { ...p } : null;
  }

  async createCart(): Promise<Cart> {
    const cart: Cart = { id: `local-cart-${++this.seq}`, lines: [] };
    this.carts.set(cart.id, cart);
    const saved = readSaved("bag");
    if (Array.isArray(saved))
      for (const raw of saved) {
        if (
          !raw ||
          typeof raw !== "object" ||
          typeof raw.productId !== "string" ||
          !raw.selections ||
          typeof raw.selections !== "object" ||
          !Number.isInteger(raw.quantity) ||
          raw.quantity < 1
        )
          continue;
        try {
          await this.addLine(cart.id, {
            productId: raw.productId,
            selections: raw.selections,
            quantity: raw.quantity,
          });
        } catch {
          /* Ignore stale selections. / 忽略失效选项。 */
        }
      }
    return this.clone(cart);
  }

  async getCart(cartId: string): Promise<Cart | null> {
    const c = this.carts.get(cartId);
    return c ? this.clone(c) : null;
  }

  async addLine(cartId: string, input: AddLineInput): Promise<Cart> {
    const cart = this.mustGet(cartId);
    if (!Number.isInteger(input.quantity) || input.quantity < 1)
      throw new CommerceError("invalid_quantity", "Invalid quantity");
    const product = this.product(input.productId);
    if (!product)
      throw new CommerceError(
        "unknown_product",
        `No product ${input.productId}`,
      );

    const size =
      input.selections.size ??
      product.options.find((o) => o.key === "size")?.values[0] ??
      "";
    const frame =
      input.selections.frame ??
      product.options.find((o) => o.key === "frame")?.values[0] ??
      "";

    const selections = {
      paper: input.selections.paper ?? catalog.opts.Paper[0],
      size,
      signature: input.selections.signature ?? catalog.opts.Signature[0],
      frame,
    };
    for (const option of product.options) {
      if (
        !option.values.includes(
          selections[option.key as keyof typeof selections],
        )
      )
        throw new CommerceError("invalid_option", "Unknown product option");
    }
    const existing = cart.lines.find(
      (l) =>
        l.productId === input.productId &&
        Object.entries(selections).every(
          ([key, value]) => l.selections[key] === value,
        ),
    );
    if (existing) {
      existing.quantity = Math.min(
        MAX_QTY,
        existing.quantity + Math.max(1, input.quantity),
      );
    } else {
      const line: CartLine = {
        id: `line-${++this.seq}`,
        productId: product.id,
        title: product.title,
        selections,
        quantity: Math.min(MAX_QTY, Math.max(1, input.quantity)),
        unitPrice: { ...product.price },
        artworkIndex: (product.raw as { artworkIndex?: number } | undefined)
          ?.artworkIndex,
      };
      cart.lines.push(line);
    }
    return this.clone(cart);
  }

  async updateLine(
    cartId: string,
    lineId: string,
    quantity: number,
  ): Promise<Cart> {
    if (!Number.isInteger(quantity) || quantity < 0)
      throw new CommerceError("invalid_quantity", "Invalid quantity");
    const cart = this.mustGet(cartId);
    const line = cart.lines.find((l) => l.id === lineId);
    if (!line) throw new CommerceError("unknown_line", `No line ${lineId}`);
    const q = Math.max(0, Math.min(MAX_QTY, quantity));
    if (q === 0) cart.lines = cart.lines.filter((l) => l.id !== lineId);
    else line.quantity = q;
    return this.clone(cart);
  }

  async removeLine(cartId: string, lineId: string): Promise<Cart> {
    const cart = this.mustGet(cartId);
    cart.lines = cart.lines.filter((l) => l.id !== lineId);
    return this.clone(cart);
  }

  async clearCart(cartId: string): Promise<Cart> {
    const cart = this.mustGet(cartId);
    cart.lines = [];
    return this.clone(cart);
  }

  async checkout(cart: Cart): Promise<CheckoutResult> {
    if (!cart.lines.length)
      throw new CommerceError("empty_cart", "Cannot check out an empty cart.");
    const total = cart.lines.reduce(
      (s, l) => s + l.unitPrice.amount * l.quantity,
      0,
    );

    return {
      ok: true,
      total: { amount: total, code: BASE },
      message: "Preview complete. No order was placed.",
    };
  }

  // ── helpers ────────────────────────────────────────────────────────
  private mustGet(cartId: string): Cart {
    const c = this.carts.get(cartId);
    if (!c) throw new CommerceError("unknown_cart", `No cart ${cartId}`);
    return c;
  }
  private clone(c: Cart): Cart {
    save(
      "bag",
      c.lines.map(({ productId, selections, quantity }) => ({
        productId,
        selections,
        quantity,
      })),
    );
    return {
      id: c.id,
      lines: c.lines.map((l) => ({
        ...l,
        selections: { ...l.selections },
        unitPrice: { ...l.unitPrice },
      })),
    };
  }
}
