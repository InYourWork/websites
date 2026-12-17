// Page registry — the single, human-readable map of every route in the site.
// Each page's markup and metadata live in its own module under src/pages/; this
// barrel simply composes the full static shell (used by App.tsx via appMarkup)
// and documents the route → section → title wiring in one place.
import { shellMeta, SHELL_MARKUP } from './shell';
import { homeMeta, HOME_MARKUP } from './home';
import { cartMeta, CART_MARKUP } from './cart';
import { checkoutMeta, CHECKOUT_MARKUP } from './checkout';
import { shopMeta, SHOP_MARKUP } from './shop';
import { productMeta, PRODUCT_MARKUP } from './product';

// Concatenated in the exact original order so the resulting DOM is byte-identical.
export const PAGE_MARKUPS = [
  SHELL_MARKUP,
  HOME_MARKUP,
  CART_MARKUP,
  CHECKOUT_MARKUP,
  SHOP_MARKUP,
  PRODUCT_MARKUP,
];

// Ordered page metadata (shell first as the shared frame, then the routed pages).
export const PAGES = [shellMeta, homeMeta, shopMeta, productMeta, cartMeta, checkoutMeta];

export { shellMeta, homeMeta, cartMeta, checkoutMeta, shopMeta, productMeta };
