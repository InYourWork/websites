// Lightweight hash router — the single source of truth for which page is shown.
// Runtime provides no SPA history fallback, so we use hash routes (#/shop …) that
// work under any sub-path, support browser forward/back, and allow direct refresh
// into any page. The 3D scene lives behind the router: route changes only drive the
// existing imperative state functions, so WebGL never reloads between pages.
// Lightweight hash router: the single source of truth for page state. The
// runtime has no history fallback, so hash routes support forward/back and a
// direct refresh into any page; the 3D scene lives behind it and never reloads.
export type RouteName = 'home' | 'browse' | 'list' | 'product' | 'cart' | 'checkout' | 'read' | 'stores' | 'search';

export interface Route { name: RouteName; key?: string; }

// Titles come from the i18n dictionary so they follow the active language.
const TITLE_KEY: Record<RouteName, string> = {
  home: 'meta.home',
  browse: 'meta.browse',
  list: 'meta.list',
  product: 'meta.product',
  cart: 'meta.cart',
  checkout: 'meta.checkout',
  read: 'meta.read',
  stores: 'meta.stores',
  search: 'meta.search',
};

// ---- Preview-channel preservation ------------------------------------------
// The layout SDK (public/website-sdk.js) reads its parent channel from
// `new URLSearchParams(location.hash.slice(1)).get('iyw-preview')`. Because this is an
// SPA the router rewrites the hash on every navigation, which would otherwise drop that
// channel and make a reload inside the site console stop reporting layout. So when the
// page boots WITH a channel we keep it attached to every route as a named param:
//   console preview : #iyw-preview=<channel>&p=%2Fshop
//   normal / local  : #/shop        (byte-identical to before)
let previewChannel: string | null = null;

export function parseHash(h: string): Route {
  h = (h || '#/').replace(/^#/, '');
  // Only the channel-preserved form contains '='; a plain route never does.
  if (h.indexOf('=') !== -1) {
    const params = new URLSearchParams(h);
    const ch = params.get('iyw-preview');
    if (ch) previewChannel = ch;                       // re-latch on every resolve
    h = params.get('p') != null ? decodeURIComponent(params.get('p') as string) : '/';
  }
  if (!h) h = '/';
  if (h.startsWith('/product/')) return { name: 'product', key: h.slice('/product/'.length) };
  if (h === '/browse') return { name: 'browse' };
  if (h === '/shop') return { name: 'list' };
  if (h === '/cart') return { name: 'cart' };
  if (h === '/checkout') return { name: 'checkout' };
  if (h === '/read') return { name: 'read' };
  if (h === '/stores') return { name: 'stores' };
  if (h === '/search') return { name: 'search' };
  return { name: 'home' };
}

function routePath(r: Route): string {
  switch (r.name) {
    case 'browse': return '/browse';
    case 'list': return '/shop';
    case 'product': return '/product/' + (r.key || '');
    case 'cart': return '/cart';
    case 'checkout': return '/checkout';
    case 'read': return '/read';
    case 'stores': return '/stores';
    case 'search': return '/search';
    default: return '/';
  }
}

export function routeToHash(r: Route): string {
  const path = routePath(r);
  // Outside a console preview, emit the clean route (unchanged behaviour).
  if (!previewChannel) return '#' + path;
  return '#iyw-preview=' + encodeURIComponent(previewChannel) + '&p=' + encodeURIComponent(path);
}

// Latch the channel from the boot URL before any navigation can rewrite the hash.
parseHash(window.location.hash);

export function go(r: Route): void {
  const h = routeToHash(r);
  if (window.location.hash !== h) window.location.hash = h;
}

export function setTitle(r: Route): void {
  document.title = titleResolver ? titleResolver(TITLE_KEY[r.name]) : 'Ember & Wick';
}

// Injected by i18n to avoid a circular import (router <-> i18n).
let titleResolver: ((key: string) => string) | null = null;
export function bindTitleResolver(fn: (key: string) => string): void { titleResolver = fn; }

let applying = false;

// Wire hash changes to a single callback. `applying` guards against re-entrancy
// when the engine itself moves the route as a side effect of its own logic.
// Wire hash changes to one callback; applying guards re-entrancy when an
// engine side effect moves the route.
export function startRouter(onRoute: (r: Route) => void): void {
  const run = (r: Route) => { setTitle(r); onRoute(r); };
  window.addEventListener('hashchange', () => { applying = true; try { run(parseHash(window.location.hash)); } finally { applying = false; } });
  // Initial resolve (after a short tick so the DOM shell + scene refs exist).
  // Initial resolve, deferred a tick so the DOM shell and scene refs exist.
  setTimeout(() => { run(parseHash(window.location.hash || '#/')); }, 0);
}

export function isApplying(): boolean { return applying; }
