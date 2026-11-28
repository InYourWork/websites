// Local demo bag only; no payment or order is created.
// 仅为本地演示购物袋，不创建支付或订单。
export type CartItem = {
  id: string;
  name: string;
  price: string;
  size: string;
  qty: number;
  image: string;
};
// Resolve the deployment root so language and detail pages share only this site's bag.
// 从页面基址确定部署根路径，让语言页与详情页只共享当前站点的购物袋。
const sitePath =
  typeof window === "undefined"
    ? "/"
    : new URL(
        document.documentElement.dataset.root ?? "./",
        window.location.href,
      ).pathname;
const STORAGE_KEY = `website.dtc-beauty-lookbook.bag:${sitePath}`;
export const bagKey = (id: string, size: string) => `${id}::${size}`;
let memory: CartItem[] | null = null;
let store: Storage | null | undefined;

function getStore(): Storage | null {
  if (store !== undefined) return store;
  try {
    store = window.localStorage;
  } catch {
    store = null;
  }
  return store;
}
function validItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    ["id", "name", "price", "size", "image"].every(
      (key) => typeof item[key] === "string",
    ) &&
    typeof item.qty === "number" &&
    Number.isSafeInteger(item.qty) &&
    item.qty > 0
  );
}
export function readCart(): CartItem[] {
  if (memory !== null) return memory;
  try {
    const raw = getStore()?.getItem(STORAGE_KEY);
    const value: unknown = raw ? JSON.parse(raw) : [];
    memory = Array.isArray(value) ? value.filter(validItem) : [];
  } catch {
    memory = [];
  }
  return memory;
}
function persist(items: CartItem[]) {
  memory = items;
  try {
    getStore()?.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* Keep the in-memory bag when storage is unavailable. / 存储不可用时保留内存购物袋。 */
  }
  if (typeof document !== "undefined")
    document.dispatchEvent(new CustomEvent("bag:update"));
}
export function subscribe(callback: () => void): () => void {
  const update = () => callback();
  const external = (event: StorageEvent) => {
    if (
      (event.key !== null && event.key !== STORAGE_KEY) ||
      (event.storageArea && event.storageArea !== getStore())
    )
      return;
    memory = null;
    callback();
  };
  if (typeof document !== "undefined")
    document.addEventListener("bag:update", update);
  if (typeof window !== "undefined")
    window.addEventListener("storage", external);
  return () => {
    if (typeof document !== "undefined")
      document.removeEventListener("bag:update", update);
    if (typeof window !== "undefined")
      window.removeEventListener("storage", external);
  };
}
export function openBag() {
  if (typeof document !== "undefined")
    document.dispatchEvent(new CustomEvent("bag:open"));
}
export function addToBag(input: Omit<CartItem, "qty">, qty = 1): void {
  if (!validItem({ ...input, qty })) return;
  const items = readCart();
  const key = bagKey(input.id, input.size);
  const found = items.some((item) => bagKey(item.id, item.size) === key);
  // Publish a new snapshot so every mounted subscriber can update.
  // 发布新快照，确保各个已挂载的订阅组件能够更新。
  persist(
    found
      ? items.map((item) =>
          bagKey(item.id, item.size) === key
            ? { ...item, ...input, qty: item.qty + qty }
            : item,
        )
      : [...items, { ...input, qty }],
  );
  openBag();
}
export function setQty(id: string, size: string, qty: number): void {
  if (!Number.isSafeInteger(qty) || qty < 0) return;
  persist(
    readCart()
      .map((item) =>
        bagKey(item.id, item.size) === bagKey(id, size)
          ? { ...item, qty }
          : item,
      )
      .filter((item) => item.qty > 0),
  );
}
export function removeFromBag(id: string, size: string): void {
  persist(
    readCart().filter(
      (item) => bagKey(item.id, item.size) !== bagKey(id, size),
    ),
  );
}
export function clearBag(): void {
  persist([]);
}

// Render current-language product data instead of cached names and currencies.
// 使用当前语言的产品数据展示，不复用缓存的名称与币种。
export function resolveCart(
  items: CartItem[],
  products: Array<Pick<CartItem, "id" | "name" | "price" | "image">>,
): CartItem[] {
  return items.flatMap((item) => {
    const product = products.find((product) => product.id === item.id);
    return product
      ? [
          {
            ...item,
            name: product.name,
            price: product.price,
            image: product.image,
          },
        ]
      : [];
  });
}
export function parsePrice(price: string): { num: number; symbol: string } {
  const num = parseFloat(price.replace(/[^0-9.]/g, ""));
  const symbol = price.replace(/[0-9.,\s]/g, "");
  return { num: Number.isFinite(num) ? num : 0, symbol };
}
export function cartTotals(items: CartItem[]) {
  let subtotal = 0,
    symbol = "",
    count = 0;
  for (const item of items) {
    const parsed = parsePrice(item.price);
    subtotal += parsed.num * item.qty;
    if (!symbol) symbol = parsed.symbol;
    count += item.qty;
  }
  return { subtotal, symbol, count };
}
export function formatMoney(symbol: string, value: number): string {
  return `${symbol}${value % 1 === 0 ? value.toLocaleString() : value.toFixed(2)}`;
}
