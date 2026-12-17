// Page: cart
// Cart: shared #cart-panel used both as the Basket drawer and the full #/cart page.
export const CART_MARKUP = `<div class="cart-overlay" id="cart-overlay"></div>
<aside class="cart-panel" id="cart-panel" aria-hidden="true" aria-label="Your basket" data-i18n-al="cart.title">
  <div class="cart-page">
    <button class="cart-back" id="cart-back" aria-label="Back to shop"><span data-i18n="cart.back">&larr; Continue shopping</span></button>
    <div class="cart-head">
      <span class="cart-title" data-i18n="cart.title">Your basket</span>
      <button class="cart-close" id="cart-close" aria-label="Close basket">&times;</button>
    </div>
    <div class="cart-items" id="cart-items"></div>
    <div class="cart-empty" id="cart-empty" data-i18n="cart.empty">Your basket is empty.</div>
    <div class="cart-foot">
      <div class="cart-total"><span data-i18n="cart.total">Total</span><span id="cart-total">&euro;0.00</span></div>
      <button class="cart-checkout" id="cart-checkout" data-i18n="cart.checkout">Checkout</button>
      <button class="cart-view" id="cart-view" data-i18n="cart.viewfull">View full cart &rarr;</button>
    </div>
  </div>
</aside>

`;

export const cartMeta = {
  name: 'cart',
  route: 'cart',
  sectionId: 'cart-panel',
  titleKey: 'meta.cart'
};

// Cart page logic: parse a numeric price out of a display string like '€42.00'.
export const priceNum = (p: string | number) => parseFloat(String(p).replace(/[^0-9.]/g, '')) || 0;
