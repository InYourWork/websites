import GalleryPage from "./GalleryPage";
import ShopPage from "./ShopPage";
import PrintDetailPage from "./PrintDetailPage";
import CartPage from "./CartPage";
import WishlistPage from "./WishlistPage";
import NotFoundPage from "./NotFoundPage";
import type { ComponentType } from "react";
export const components: Record<string, ComponentType> = {
  home: GalleryPage,
  shop: ShopPage,
  print: PrintDetailPage,
  cart: CartPage,
  wishlist: WishlistPage,
  "404": NotFoundPage,
};
