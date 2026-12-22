import type { RouteName } from '../router';
export const PAGE_PATHS: Record<Exclude<RouteName, 'product'>, string> = {
  home: '', browse: 'browse/', list: 'shop/', cart: 'cart/', checkout: 'checkout/',
  read: 'read/', stores: 'stores/', search: 'search/',
};
