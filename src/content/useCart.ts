import { useEffect, useState } from "react";
import { site } from "./index";
import {
  type CartItem,
  readCart,
  cartTotals,
  subscribe,
  resolveCart,
} from "./cart";

// Hydration-safe hook: the server render and the first client paint both show
// an empty bag, then the real contents sync from localStorage after mount.
// 静态 HTML 与首次接管均显示空购物袋，挂载后同步本地数据。
export function useBag() {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => {
    setItems(readCart());
    return subscribe(() => setItems(readCart()));
  }, []);
  const localized = resolveCart(items, site.products);
  const { subtotal, symbol, count } = cartTotals(localized);
  return { items: localized, subtotal, symbol, count };
}
