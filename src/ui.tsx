import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

/**
 * Global UI state (shared overlays that live above the router), kept tiny:
 * only the cart drawer open/close for now. 全局 UI 状态（跨路由的浮层），
 * 目前只有购物车抽屉的开合。
 */
interface UiValue {
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

const Ctx = createContext<UiValue | null>(null);

export function UiProvider({ children }: { children: React.ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const value = useMemo<UiValue>(
    () => ({ cartOpen, openCart, closeCart }),
    [cartOpen, openCart, closeCart],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useUi(): UiValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("useUi must be used within UiProvider");
  return v;
}
