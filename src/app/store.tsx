// Single shared application store. It is intentionally framework-agnostic (a
// plain observable) so the imperative three.js hero can read/write the SAME cart
// and product-image cache as the React pages — one source of truth, no duplication.
// React components subscribe through the provider below; navigation (route change)
// never touches this state, so the cart and language survive across every page.
import {
  createContext, useContext, useEffect, useState,
  type ReactNode,
} from 'react';
import { PRODUCTS } from '../three/data';
import { t as tRaw, prod as prodRaw, getLang, setLang, onLangChange, type Lang } from '../three/i18n';

export interface CartLine { key: string; qty: number; }

type Listener = () => void;

// Price is stored as a string like "$38" — parse the leading number for totals.
function priceNum(key: string): number {
  const m = String(PRODUCTS[key]?.price ?? '').match(/[\d.]+/);
  return m ? parseFloat(m[0]) : 0;
}

// ---- observable store singleton --------------------------------------------
class Store {
  private items: CartLine[] = [];
  private listeners = new Set<Listener>();
  images: Record<string, string> = {};
  private imgListeners = new Set<Listener>();

  subscribe(fn: Listener) { this.listeners.add(fn); return () => { this.listeners.delete(fn); }; }
  subscribeImages(fn: Listener) { this.imgListeners.add(fn); return () => { this.imgListeners.delete(fn); }; }
  private emit() { this.listeners.forEach((l) => l()); }
  private emitImg() { this.imgListeners.forEach((l) => l()); }

  getCart(): CartLine[] { return this.items; }
  count(): number { return this.items.reduce((s, c) => s + c.qty, 0); }
  total(): number { return this.items.reduce((s, c) => s + priceNum(c.key) * c.qty, 0); }

  add(key: string, qty = 1) {
    const line = this.items.find((c) => c.key === key);
    if (line) line.qty += qty; else this.items.push({ key, qty });
    this.emit();
  }
  remove(key: string) {
    const i = this.items.findIndex((c) => c.key === key);
    if (i !== -1) { this.items[i].qty -= 1; if (this.items[i].qty <= 0) this.items.splice(i, 1); }
    this.emit();
  }
  clear() { this.items = []; this.emit(); }

  // The hero fills product image caches after rendering each GLB model.
  setImage(key: string, url: string) { this.images[key] = url; this.emitImg(); }
}

export const appStore = new Store();
// Bridge so the imperative engine (which cannot import React hooks) reaches the
// same instance. Kept on window to avoid any bundler circular-import surprises.
(globalThis as any).__EW_STORE = appStore;

// ---- React bindings ---------------------------------------------------------
interface AppApi {
  cart: CartLine[];
  lang: Lang;
  count: number;
  total: number;
  t: (k: string) => string;
  prod: (k: string) => ReturnType<typeof prodRaw>;
  setLanguage: (l: Lang) => void;
  add: (k: string) => void;
  remove: (k: string) => void;
  clear: () => void;
}

const Ctx = createContext<AppApi | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  // A tick counter forces a re-render whenever the observable store mutates. The
  // provider itself also re-renders on route change (App is above it), so translated
  // text stays fresh. Language changes funnel through setLanguage below, which bumps.
  const [tick, setTick] = useState(0);
  const bump = () => setTick((n) => n + 1);
  useEffect(() => appStore.subscribe(bump), []);
  // The imperative hero can also switch the language (shared dropdown wiring);
  // re-render the whole content subtree whenever the active language changes.
  useEffect(() => { onLangChange(bump); }, []);

  // Rebuilt every render; the tick is what triggers that render, so the getters
  // below always reflect the latest cart / language at read time.
  const value: AppApi = {
    cart: appStore.getCart().map((c) => ({ ...c })),
    lang: getLang(),
    count: appStore.count(),
    total: appStore.total(),
    t: tRaw,
    prod: prodRaw,
    setLanguage: (l: Lang) => { setLang(l); bump(); },
    add: (k: string) => appStore.add(k),
    remove: (k: string) => appStore.remove(k),
    clear: () => appStore.clear(),
  };
  void tick; // tick only exists to drive re-renders

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppApi {
  const c = useContext(Ctx);
  if (!c) throw new Error('useApp must be used inside <AppProvider>');
  return c;
}

// Re-render a component when the shared cart store changes.
export function useStoreTick(): void {
  const [, setTick] = useState(0);
  useEffect(() => appStore.subscribe(() => setTick((n) => n + 1)), []);
}

// Re-render when product image caches update (hero paints them asynchronously).
export function useImageTick(): Record<string, string> {
  const [map, setMap] = useState<Record<string, string>>({ ...appStore.images });
  useEffect(() => appStore.subscribeImages(() => setMap({ ...appStore.images })), []);
  return map;
}
