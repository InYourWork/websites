import { currentRoute, routeHref, siteRoot } from './static-routing';
export type RouteName = 'home' | 'browse' | 'list' | 'product' | 'cart' | 'checkout' | 'read' | 'stores' | 'search';
export interface Route { name: RouteName; key?: string; }
export function go(route: Route): void {
  const current = currentRoute();
  const target = routeHref(route);
  // 场景的两个视图之间切换时保留 WebGL 实例。
  if (['home', 'browse'].includes(current.name) && ['home', 'browse'].includes(route.name)) {
    const root = siteRoot();
    history.pushState(null, '', target);
    const meta = document.querySelector<HTMLMetaElement>('meta[name="site-root"]');
    if (meta) meta.content = root;
    window.dispatchEvent(new PopStateEvent('popstate'));
  } else window.location.assign(target);
}
let titleResolver: ((key: string) => string) | null = null;
export function bindTitleResolver(fn: (key: string) => string) { titleResolver = fn; }
export function setTitle(route: Route) {
  if (typeof document !== 'undefined' && titleResolver) document.title = titleResolver('meta.' + route.name);
}
export function startRouter(onRoute: (route: Route) => void): () => void {
  const run = () => { const route = currentRoute(); setTitle(route); onRoute(route); };
  window.addEventListener('popstate', run);
  run();
  return () => window.removeEventListener('popstate', run);
}
