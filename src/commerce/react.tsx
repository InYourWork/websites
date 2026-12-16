import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { CommerceProvider as CommerceProviderContract } from "./provider";
import { createCommerceProvider } from "./client";
import { resolveSettings } from "./config";
import type { Cart, CartLine, CheckoutResult, Money } from "./types";
import { CommerceError } from "./types";

interface CommerceValue {
  providerId: string;
  providerLabel: string;
  ready: boolean;
  lines: CartLine[];
  count: number;
  subtotal: Money;
  justAddedId?: string;
  add: (
    productId: string,
    selections: Record<string, string>,
    quantity?: number,
  ) => void;
  update: (lineId: string, quantity: number) => void;
  remove: (lineId: string) => void;
  clear: () => void;
  checkout: () => Promise<CheckoutResult>;
  checkoutState: "idle" | "loading" | "done" | "error";
  lastResult?: CheckoutResult;
  error?: string;
}

const EMPTY_CART: Cart = { id: "", lines: [] };
const Ctx = createContext<CommerceValue | null>(null);

/**
 * Provides the active commerce backend + a live cart to the whole app.
 * 向全站提供当前电商后端与实时购物车。
 */
export function CommerceProvider({ children }: { children: React.ReactNode }) {
  // Build the backend once, from environment config. / 依据环境变量只构建一次后端。
  const provider = useMemo<CommerceProviderContract>(
    () => createCommerceProvider(resolveSettings(import.meta.env)),
    [],
  );

  const [cart, setCart] = useState<Cart>(EMPTY_CART);
  const cartIdRef = useRef<string>("");
  const [justAddedId, setJustAddedId] = useState<string | undefined>();
  const [checkoutState, setCheckoutState] =
    useState<CommerceValue["checkoutState"]>("idle");
  const [lastResult, setLastResult] = useState<CheckoutResult | undefined>();
  const [error, setError] = useState<string | undefined>();

  // Ensure a cart exists as soon as a provider is ready.
  useEffect(() => {
    let alive = true;
    provider
      .createCart()
      .then((c) => {
        if (alive) {
          cartIdRef.current = c.id;
          setCart(c);
        }
      })
      .catch((e: unknown) => {
        if (alive) setError(e instanceof Error ? e.message : String(e));
      });
    return () => {
      alive = false;
    };
  }, [provider]);

  const apply = useCallback((next: Cart) => {
    setCart(next);
    setCheckoutState("idle");
    setLastResult(undefined);
    if (next.id) cartIdRef.current = next.id;
  }, []);

  const guard = useCallback((e: unknown): void => {
    const msg =
      e instanceof CommerceError
        ? e.message
        : e instanceof Error
          ? e.message
          : String(e);
    setError(msg);
  }, []);

  const add = useCallback(
    (productId: string, selections: Record<string, string>, quantity = 1) => {
      const cid = cartIdRef.current;
      if (!cid) return;
      setError(undefined);
      provider
        .addLine(cid, { productId, selections, quantity })
        .then((next) => {
          apply(next);

          const hit =
            next.lines.find(
              (l) =>
                l.productId === productId &&
                Object.entries(selections).every(
                  ([key, value]) => l.selections[key] === value,
                ),
            ) ?? next.lines[next.lines.length - 1];
          if (hit) {
            setJustAddedId(hit.id);
            setTimeout(
              () => setJustAddedId((id) => (id === hit.id ? undefined : id)),
              600,
            );
          }
        }, guard);
    },
    [provider, apply, guard],
  );

  const update = useCallback(
    (lineId: string, quantity: number) => {
      const cid = cartIdRef.current;
      if (!cid) return;
      provider.updateLine(cid, lineId, quantity).then(apply, guard);
    },
    [provider, apply, guard],
  );

  const remove = useCallback(
    (lineId: string) => {
      const cid = cartIdRef.current;
      if (!cid) return;
      provider.removeLine(cid, lineId).then(apply, guard);
    },
    [provider, apply, guard],
  );

  const clear = useCallback(() => {
    const cid = cartIdRef.current;
    if (!cid) return;
    provider.clearCart(cid).then(apply, guard);
  }, [provider, apply, guard]);

  const checkout = useCallback(async (): Promise<CheckoutResult> => {
    setCheckoutState("loading");
    setError(undefined);
    try {
      const res = await provider.checkout(cart);
      setLastResult(res);
      setCheckoutState("done");
      if (res.ok && res.redirectUrl) window.location.assign(res.redirectUrl);
      return res;
    } catch (e: unknown) {
      guard(e);
      setCheckoutState("error");
      throw e;
    }
  }, [provider, cart, guard]);

  const count = useMemo(
    () => cart.lines.reduce((s, l) => s + l.quantity, 0),
    [cart.lines],
  );
  const subtotal = useMemo<Money>(() => {
    const amount = cart.lines.reduce(
      (s, l) => s + l.unitPrice.amount * l.quantity,
      0,
    );
    const code = cart.lines[0]?.unitPrice.code ?? "USD";
    return { amount, code };
  }, [cart.lines]);

  const value = useMemo<CommerceValue>(
    () => ({
      providerId: provider.id,
      providerLabel: provider.label,
      ready: provider.ready,
      lines: cart.lines,
      count,
      subtotal,
      justAddedId,
      add,
      update,
      remove,
      clear,
      checkout,
      checkoutState,
      lastResult,
      error,
    }),
    [
      provider,
      cart.lines,
      count,
      subtotal,
      justAddedId,
      add,
      update,
      remove,
      clear,
      checkout,
      checkoutState,
      lastResult,
      error,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCommerce(): CommerceValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("useCommerce must be used within a CommerceProvider");
  return v;
}
