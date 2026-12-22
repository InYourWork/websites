import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { PRODUCTS } from '../content/catalog';
import config from '../content/config.json';
import { assetHref, siteRoot } from '../static-routing';
import { t, prod, getLang, setLang, type Lang } from '../three/i18n';
import { normalizeCart, type CartLine } from './cart';
export type { CartLine } from './cart';
type Listener = () => void;
class Store {
  private items: CartLine[] = [];
  private listeners = new Set<Listener>();
  private storageKey() { return config.cartStorageKey + ':' + siteRoot(); }
  restore() {
    try { this.items = normalizeCart(JSON.parse(localStorage.getItem(this.storageKey()) || '[]'), Object.keys(PRODUCTS)); }
    catch { this.items = []; }
    this.listeners.forEach(listener => listener());
  }
  subscribe(fn: Listener) { this.listeners.add(fn); return () => { this.listeners.delete(fn); }; }
  private emit() {
    try { localStorage.setItem(this.storageKey(), JSON.stringify(this.items)); } catch { /* Storage can be disabled. / 存储可能被禁用。 */ }
    this.listeners.forEach(listener => listener());
  }
  getCart(): CartLine[] { return this.items.map(item => ({ ...item })); }
  count() { return this.items.reduce((sum, item) => sum + item.qty, 0); }
  total() { return this.items.reduce((sum, item) => sum + Number(PRODUCTS[item.key].price.replace(/[^0-9.]/g, '')) * item.qty, 0); }
  add(key: string, qty = 1) {
    this.items = normalizeCart([...this.items, { key, qty }], Object.keys(PRODUCTS)); this.emit();
  }
  remove(key: string) {
    this.items = this.items.map(item => item.key === key ? { ...item, qty: item.qty - 1 } : item).filter(item => item.qty > 0); this.emit();
  }
  clear() { this.items = []; this.emit(); }
}
export const appStore = new Store();
interface AppApi {
  cart: CartLine[]; lang: Lang; count: number; total: number;
  t: typeof t; prod: typeof prod; setLanguage: typeof setLang;
  add: (key: string) => void; remove: (key: string) => void; clear: () => void;
}
const Context = createContext<AppApi | null>(null);
export function AppProvider({ children }: { children: ReactNode }) {
  const [, update] = useState(0);
  useEffect(() => {
    const unsubscribe = appStore.subscribe(() => update(value => value + 1));
    appStore.restore();
    return unsubscribe;
  }, []);
  const value: AppApi = {
    cart: appStore.getCart(), lang: getLang(), count: appStore.count(), total: appStore.total(),
    t, prod, setLanguage: setLang, add: key => appStore.add(key), remove: key => appStore.remove(key), clear: () => appStore.clear(),
  };
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useApp(): AppApi {
  const context = useContext(Context);
  if (!context) throw new Error('AppProvider is required');
  return context;
}
export function useImageTick(): Record<string, string> {
  return Object.fromEntries(Object.keys(PRODUCTS).map(key => [key, assetHref('products/' + key + '.png')]));
}
