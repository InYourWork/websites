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

/** Credentials for the Shopify Storefront API. / 连接 Shopify 店面 API 所需凭据。 */
export interface ShopifyConfig {
  /** e.g. "lanterns.myshopify.com" / 店铺域名。 */
  storeDomain?: string;
  /** Public Storefront API access token (never a private/admin token). */
  storefrontAccessToken?: string;
  /** API version, e.g. "2024-10". / 接口版本。 */
  apiVersion?: string;
}

interface ShopifyMoney {
  amount: string;
  currencyCode: string;
}
interface ShopifySelectedOption {
  name: string;
  value: string;
}
interface ShopifyNode {
  node: Record<string, unknown>;
}
interface ShopifyEdge {
  edges: ShopifyNode[];
}

/**
 * Shopify adapter implementation; application integration is incomplete.
 * Shopify 适配器实现；应用接入尚未完成。
 * Provider selection remains disabled until catalog, variants and checkout are verified.
 * 完成目录、变体与结账验证前，不开放配置启用。
 */
export class ShopifyCommerceProvider implements CommerceProvider {
  readonly id = "shopify";
  readonly label = "Shopify Storefront API";
  private readonly cfg: ShopifyConfig;

  constructor(cfg: ShopifyConfig) {
    this.cfg = cfg;
  }

  get ready(): boolean {
    return Boolean(this.cfg.storeDomain && this.cfg.storefrontAccessToken);
  }

  private get endpoint(): string {
    const domain = this.cfg.storeDomain;
    const token = this.cfg.storefrontAccessToken;
    if (!domain || !token) {
      throw new CommerceError(
        "not_configured",
        "Shopify provider selected but store domain / storefront token are missing. Set VITE_SHOPIFY_STORE_DOMAIN and VITE_SHOPIFY_STOREFRONT_TOKEN.",
      );
    }
    const version = this.cfg.apiVersion ?? "2024-10";
    return `https://${domain}/api/${version}/graphql.json`;
  }

  private async gql<T>(
    query: string,
    variables: Record<string, unknown>,
  ): Promise<T> {
    const token = this.cfg.storefrontAccessToken;
    const res = await fetch(this.endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": token ?? "",
      },
      body: JSON.stringify({ query, variables }),
    });
    if (!res.ok)
      throw new CommerceError(
        "http_error",
        `Shopify responded ${res.status}`,
        true,
      );
    const json = (await res.json()) as {
      errors?: { message: string }[];
      data?: T;
    };
    if (json.errors?.length)
      throw new CommerceError("graphql_error", json.errors[0].message, true);
    if (!json.data)
      throw new CommerceError(
        "empty_response",
        "Shopify returned no data",
        true,
      );
    return json.data;
  }

  async listProducts(): Promise<Product[]> {
    const data = await this.gql<{ products: ShopifyEdge }>(
      `query($first:Int){ products(first:$first){ edges{ node{
        id handle title vendor publishedAt description
        options{ name values }
        priceRange{ minVariantPrice{ amount currencyCode } }
        featuredImage{ url altText }
      }}}}`,
      { first: 50 },
    );
    return (data.products.edges ?? []).map((e, i) => this.toProduct(e.node, i));
  }

  async getProduct(id: string): Promise<Product | null> {
    const list = await this.listProducts();
    return list.find((p) => p.id === id) ?? null;
  }

  async createCart(): Promise<Cart> {
    const data = await this.gql<{
      cartCreate: { cart: { id: string; lines: ShopifyEdge } };
    }>(
      `mutation{ cartCreate(input:{lines:[]}){ cart{ id lines(first:100){ edges{ node{
        id merchandise{ product{ id title } title } quantity cost{ totalAmount{ amount currencyCode } } } } } } } }`,
      {},
    );
    return this.toCart(data.cartCreate.cart);
  }

  async getCart(cartId: string): Promise<Cart | null> {
    const data = await this.gql<{
      cart: { id: string; lines: ShopifyEdge } | null;
    }>(
      `query($id:ID!){ cart(id:$id){ id lines(first:100){ edges{ node{
        id merchandise{ product{ id title } title } quantity cost{ totalAmount{ amount currencyCode } } } } } } }`,
      { id: cartId },
    );
    return data.cart ? this.toCart(data.cart) : null;
  }

  async addLine(cartId: string, input: AddLineInput): Promise<Cart> {
    const merchandiseId = this.merchandiseId(input);
    const data = await this.gql<{
      cartLinesAdd: { cart: { id: string; lines: ShopifyEdge } };
    }>(
      `mutation($cartId:ID!,$lines:[CartLineInput!]!){ cartLinesAdd(cartId:$cartId,lines:$lines){ cart{
        id lines(first:100){ edges{ node{
          id merchandise{ product{ id title } title } quantity cost{ totalAmount{ amount currencyCode } } } } } } } }`,
      {
        cartId,
        lines: [{ merchandiseId, quantity: Math.max(1, input.quantity) }],
      },
    );
    return this.toCart(data.cartLinesAdd.cart);
  }

  async updateLine(
    cartId: string,
    lineId: string,
    quantity: number,
  ): Promise<Cart> {
    const data = await this.gql<{
      cartLinesUpdate: { cart: { id: string; lines: ShopifyEdge } };
    }>(
      `mutation($cartId:ID!,$lines:[CartLineUpdateInput!]!){ cartLinesUpdate(cartId:$cartId,lines:$lines){ cart{
        id lines(first:100){ edges{ node{
          id merchandise{ product{ id title } title } quantity cost{ totalAmount{ amount currencyCode } } } } } } } }`,
      { cartId, lines: [{ id: lineId, quantity: Math.max(0, quantity) }] },
    );
    return this.toCart(data.cartLinesUpdate.cart);
  }

  async removeLine(cartId: string, lineId: string): Promise<Cart> {
    const data = await this.gql<{
      cartLinesRemove: { cart: { id: string; lines: ShopifyEdge } };
    }>(
      `mutation($cartId:ID!,$lineIds:[ID!]!){ cartLinesRemove(cartId:$cartId,lineIds:$lineIds){ cart{
        id lines(first:100){ edges{ node{
          id merchandise{ product{ id title } title } quantity cost{ totalAmount{ amount currencyCode } } } } } } } }`,
      { cartId, lineIds: [lineId] },
    );
    return this.toCart(data.cartLinesRemove.cart);
  }

  async clearCart(cartId: string): Promise<Cart> {
    const cart = await this.getCart(cartId);
    if (!cart) throw new CommerceError("unknown_cart", `No cart ${cartId}`);
    let next = cart;
    for (const line of cart.lines)
      next = await this.removeLine(cartId, line.id);
    return next;
  }

  async checkout(cart: Cart): Promise<CheckoutResult> {
    if (!cart.id)
      throw new CommerceError(
        "no_cart",
        "Shopify checkout needs a remote cart id.",
      );
    const data = await this.gql<{
      cartCheckoutCreate: { checkout: { webCheckoutUrl: string } | null };
    }>(
      `mutation($cartId:ID!){ cartCheckoutCreate(input:{cartId:$cartId}){ checkout{ webCheckoutUrl } } }`,
      { cartId: cart.id },
    );
    const url = data.cartCheckoutCreate.checkout?.webCheckoutUrl;
    if (!url)
      throw new CommerceError(
        "checkout_failed",
        "Shopify did not return a checkout URL.",
        true,
      );
    return {
      ok: true,
      redirectUrl: url,
      message: "Redirecting to Shopify hosted checkout…",
    };
  }

  // ── mapping helpers ────────────────────────────────────────────────
  private merchandiseId(input: AddLineInput): string {
    // Shopify wants a variant id. Real integrations resolve the variant from
    // `input.selections` (size/frame) via `product.options`/`product.variants`.
    // Here we accept a pre-resolved variant id carried in selections.variantId.
    const v = input.selections.variantId;
    if (!v)
      throw new CommerceError(
        "variant_unresolved",
        "Shopify needs a variantId in selections.",
      );
    return v;
  }

  private toMoney(
    m: { amount: string; currencyCode: string } | undefined,
  ): Money {
    return {
      amount: Number(m?.amount ?? 0),
      code: (m?.currencyCode ?? "USD") as Money["code"],
    };
  }

  private toProduct(
    n: Record<string, unknown>,
    fallbackIndex: number,
  ): Product {
    const rawOptions =
      (n.options as { name: string; values: string[] }[]) ?? [];
    const options: OptionDef[] = rawOptions.map((o) => ({
      key: o.name.toLowerCase(),
      label: o.name,
      values: o.values,
    }));
    const price = this.toMoney(
      (n.priceRange as { minVariantPrice: ShopifyMoney } | undefined)
        ?.minVariantPrice,
    );
    const img = n.featuredImage as { url?: string } | undefined;
    const publishedAt = typeof n.publishedAt === "string" ? n.publishedAt : "";
    return {
      id: String(n.id ?? n.handle ?? fallbackIndex),
      title: String(n.title ?? ""),
      artist: String(n.vendor ?? ""),
      year: publishedAt ? Number(publishedAt.slice(0, 4)) : 0,
      description: String(n.description ?? ""),
      price,
      options,
      selects: ["size", "frame"],
      raw: { handle: n.handle, image: img?.url },
    };
  }

  private toCart(c: { id: string; lines: ShopifyEdge }): Cart {
    const lines: CartLine[] = (c.lines?.edges ?? []).map((e) => {
      const node = e.node as {
        id: string;
        quantity: number;
        merchandise: { product: { id: string; title: string }; title?: string };
        cost?: { totalAmount: ShopifyMoney };
      };
      const unit = this.toMoney(node.cost?.totalAmount);
      unit.amount = node.quantity ? unit.amount / node.quantity : unit.amount;
      return {
        id: node.id,
        productId: String(node.merchandise?.product?.id ?? ""),
        title: node.merchandise?.product?.title ?? "",
        selections: {},
        quantity: node.quantity ?? 1,
        unitPrice: unit,
      };
    });
    return { id: c.id, lines };
  }
}
