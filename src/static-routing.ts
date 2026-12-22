import config from './content/config.json';
import type { Route, RouteName } from './router';
import { PAGE_PATHS } from './pages/paths';
export { PAGE_PATHS };
let serverRoute: Route = { name: 'home' };
let serverLocale = config.defaultLocale;
let serverRoot = './';
export function setRenderContext(route: Route, locale: string, root: string) {
  serverRoute = route; serverLocale = locale; serverRoot = root;
}
export function siteRoot(): string {
  if (typeof document === 'undefined') return serverRoot;
  const root = document.querySelector<HTMLMetaElement>('meta[name="site-root"]')?.content || './';
  return new URL(root, window.location.href).pathname;
}
export function assetHref(path: string): string { return siteRoot() + path.replace(/^\.\//, ''); }
export function routePath(route: Route): string {
  return route.name === 'product' ? 'product/' + encodeURIComponent(route.key || '') + '/' : PAGE_PATHS[route.name];
}
export function localizedPath(route: Route, locale: string): string {
  return (locale === config.defaultLocale ? '' : locale + '/') + routePath(route);
}
export function routeHref(route: Route, locale = currentLocale()): string {
  return siteRoot() + localizedPath(route, locale);
}
function relativePath(): string {
  return decodeURIComponent(window.location.pathname.slice(siteRoot().length)).replace(/index\.html$/, '').replace(/^\/+|\/+$/g, '');
}
export function currentLocale(): string {
  if (typeof window === 'undefined') return serverLocale;
  const first = relativePath().split('/')[0];
  return config.locales.includes(first) ? first : config.defaultLocale;
}
export function currentRoute(): Route {
  if (typeof window === 'undefined') return serverRoute;
  let path = relativePath();
  const first = path.split('/')[0];
  if (config.locales.includes(first)) path = path.slice(first.length).replace(/^\//, '');
  if (path.startsWith('product/')) return { name: 'product', key: path.slice(8) };
  const entry = Object.entries(PAGE_PATHS).find(([, value]) => value.replace(/\/$/, '') === path);
  return { name: (entry?.[0] || 'home') as RouteName };
}
