// Static DOM shell for the hero page (nav, canvas, overlays, checkout).
// Rendered once by React; the three.js engine then binds to these ids, and all
// sections live on with CSS class toggles driven by the scene's state machine.
// Text nodes carry data-i18n / data-i18n-ph / data-i18n-al keys so i18n.applyI18n()
// can paint EN / ZH / KO without touching the engine logic.
// Static DOM shell. Text nodes carry data-i18n annotations so i18n refreshes
// all three languages without touching the engine logic.
export const APP_MARKUP = `<div class="stage"></div>
<canvas id="gl" aria-label="Ember and Wick home scent collection"></canvas>
<canvas id="ghost"></canvas>

<nav class="nav" aria-label="Main navigation">
  <ul class="nav-left">
    <li><a id="nav-shop" data-i18n="nav.shop">Shop</a></li>
    <li><a data-i18n="nav.read">Read</a></li>
    <li><a data-i18n="nav.stores">Stores</a></li>
    <li><a data-i18n="nav.search">Search</a></li>
  </ul>
  <div class="nav-right">
    <div class="lang" id="lang" role="group" aria-label="Language">
      <button class="lang-trigger" id="lang-trigger" type="button" aria-haspopup="true" aria-expanded="false">
        <svg class="lang-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18"/></svg>
        <span class="lang-current" id="lang-current">EN</span>
        <svg class="lang-caret" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
      </button>
      <ul class="lang-menu" id="lang-menu" role="menu">
        <li role="none"><button class="lang-opt" role="menuitemradio" data-lang="en" type="button">English</button></li>
        <li role="none"><button class="lang-opt" role="menuitemradio" data-lang="zh" type="button">简体中文</button></li>
        <li role="none"><button class="lang-opt" role="menuitemradio" data-lang="ko" type="button">한국어</button></li>
      </ul>
    </div>
    <a data-i18n="nav.login">Login</a>
    <span class="basket-wrap" aria-label="Basket" data-i18n-al="nav.basket">
      <span data-i18n="nav.basket">Basket</span>
      <span class="basket-dot"><span class="count"></span></span>
    </span>
    <span class="sr-only" aria-live="polite" id="basket-announce"></span>
  </div>
</nav>

<h1 class="logo">Ember & Wick</h1>

<div class="hotspot" id="hotspot"></div>
<div class="add-chip" id="add-chip"><span class="add-chip-plus">+</span><span data-i18n="chip.add">Add to basket</span></div>

<section class="edit" id="edit-section">
  <div class="edit-block" id="edit-block">
    <div class="line-mask"><span class="edit-eyebrow"><span class="glyph" data-i18n="hero.eyebrow">Scents for home</span></span></div>
    <div class="line-mask"><span class="edit-headline"><span class="glyph" data-i18n="hero.headline">Your quiet evening edit</span></span></div>
    <div class="edit-body">
      <div class="line-mask"><span class="glyph" data-i18n="hero.body1">We pair a slow-burning candle with a reed diffuser and votives</span></div>
      <div class="line-mask"><span class="glyph" data-i18n="hero.body2">in warm fig, cedar and vanilla notes for a slow, calm evening.</span></div>
    </div>
    <button class="edit-btn" id="edit-shop-btn"><span class="edit-btn-label" data-i18n="hero.shopset">Shop the Set</span></button>
  </div>
</section>

<button class="browse-back" id="browse-back" aria-label="Back to top" data-i18n-al="browse.back"><span data-i18n="browse.back">&uarr; Back to top</span></button>

<footer class="bar scene2" id="bar" data-mode="hero">
  <div class="bar-row">
    <div class="bar-price"><span class="glyph" id="bar-price">€98.00</span></div>
    <button class="bar-btn" id="bar-btn">
      <span class="bg"></span>
      <span class="label" data-i18n="bar.browseall">Browse the collection</span>
      <span class="label-added" data-i18n="bar.added">Added</span>
    </button>
    <div class="bar-name"><span class="glyph" id="bar-name">The Quiet Evening Set</span></div>
  </div>
  <div class="progress"><div class="progress-seg" id="progress-seg"></div></div>
</footer>

<div class="cart-overlay" id="cart-overlay"></div>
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

<!-- ===== CHECKOUT (full flow) ===== -->
<section class="co" id="checkout" aria-hidden="true" aria-label="Checkout" data-i18n-al="meta.checkout">
  <div class="co-inner">
    <div class="co-top">
      <div class="co-brand" data-i18n="co.brand">Ember &amp; Wick</div>
      <button class="co-close" id="co-close" aria-label="Close checkout">&times;</button>
    </div>
    <div class="co-steps" id="co-steps">
      <span class="dot" data-s="1"><b>1</b><span data-i18n="co.step1">Basket</span></span><span class="bar-line"></span>
      <span class="dot" data-s="2"><b>2</b><span data-i18n="co.step2">Delivery</span></span><span class="bar-line"></span>
      <span class="dot" data-s="3"><b>3</b><span data-i18n="co.step3">Payment</span></span>
    </div>
    <div class="co-body">
      <div class="co-main">
        <!-- Delivery -->
        <form class="co-form" id="co-delivery" novalidate>
          <h2 class="co-h" data-i18n="co.delivery_h">Delivery details</h2>
          <p class="co-sub" data-i18n="co.delivery_sub">Where should we send your order? All prices include VAT.</p>
          <div class="co-field"><label class="co-label" for="co-email" data-i18n="co.email">Email</label><input class="co-input" id="co-email" type="email" autocomplete="email" placeholder="you@example.com" data-i18n-ph="co.email_ph"><div class="co-err" data-for="co-email"></div></div>
          <div class="co-field row2"><div><label class="co-label" for="co-first" data-i18n="co.first">First name</label><input class="co-input" id="co-first" autocomplete="given-name"><div class="co-err" data-for="co-first"></div></div><div><label class="co-label" for="co-last" data-i18n="co.last">Last name</label><input class="co-input" id="co-last" autocomplete="family-name"><div class="co-err" data-for="co-last"></div></div></div>
          <div class="co-field"><label class="co-label" for="co-addr" data-i18n="co.address">Address</label><input class="co-input" id="co-addr" autocomplete="street-address" placeholder="Street and number" data-i18n-ph="co.addr_ph"><div class="co-err" data-for="co-addr"></div></div>
          <div class="co-field row2"><div><label class="co-label" for="co-city" data-i18n="co.city">City</label><input class="co-input" id="co-city" autocomplete="address-level2"><div class="co-err" data-for="co-city"></div></div><div><label class="co-label" for="co-zip" data-i18n="co.postal">Postal code</label><input class="co-input" id="co-zip" autocomplete="postal-code"><div class="co-err" data-for="co-zip"></div></div></div>
          <div class="co-field"><label class="co-label" data-i18n="co.shipping">Shipping method</label><div id="co-ship-opts"></div></div>
          <div class="co-actions"><button type="button" class="co-btn ghost" id="co-back-basket" data-i18n="co.back_basket">Back to basket</button><button type="submit" class="co-btn primary" id="co-to-payment" data-i18n="co.to_payment">Continue to payment</button></div>
        </form>
        <!-- Payment -->
        <form class="co-form" id="co-payment" novalidate>
          <h2 class="co-h" data-i18n="co.payment_h">Payment</h2>
          <p class="co-sub" data-i18n="co.payment_sub">This is a demo checkout — no real card is charged.</p>
          <div class="co-field"><label class="co-label" data-i18n="co.method">Payment method</label><div id="co-pay-opts"></div></div>
          <div class="co-field" id="co-card-fields"><label class="co-label" for="co-cardnum" data-i18n="co.cardnum">Card number</label><input class="co-input" id="co-cardnum" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" data-i18n-ph="co.card_ph"><div class="co-err" data-for="co-cardnum"></div><div class="co-field row2" style="margin-top:14px"><div><label class="co-label" for="co-exp" data-i18n="co.exp">Expiry</label><input class="co-input" id="co-exp" autocomplete="cc-exp" placeholder="MM/YY" data-i18n-ph="co.exp_ph"><div class="co-err" data-for="co-exp"></div></div><div><label class="co-label" for="co-cvc" data-i18n="co.cvc">CVC</label><input class="co-input" id="co-cvc" inputmode="numeric" autocomplete="cc-csc" placeholder="123" data-i18n-ph="co.cvc_ph"><div class="co-err" data-for="co-cvc"></div></div></div></div>
          <div class="co-actions"><button type="button" class="co-btn ghost" id="co-back-delivery" data-i18n="co.back">Back</button><button type="submit" class="co-btn primary" id="co-place" data-i18n="co.place">Place order</button></div>
        </form>
        <!-- Success -->
        <div class="co-success" id="co-success">
          <div class="co-check">&#10003;</div>
          <h2 data-i18n="co.thanks">Thank you — your order is placed</h2>
          <div class="co-order" id="co-order-id">Order EW-000000</div>
          <p class="co-sub" id="co-success-note" data-i18n="co.sent">A confirmation has been sent to your email.</p>
          <div class="co-recap" id="co-recap"></div>
          <button type="button" class="co-btn primary" id="co-continue" data-i18n="co.continue">Continue shopping</button>
        </div>
      </div>
      <aside class="co-sum" id="co-sum">
        <h3 data-i18n="co.summary">Order summary</h3>
        <div class="co-sum-items" id="co-sum-items"></div>
        <div class="co-sum-line"><span data-i18n="co.subtotal">Subtotal</span><span id="co-subtotal">€0.00</span></div>
        <div class="co-sum-line" id="co-ship-line"><span data-i18n="co.shipping_line">Shipping</span><span id="co-ship-cost">€4.90</span></div>
        <div class="co-sum-total"><span data-i18n="co.total">Total</span><span class="tp" id="co-grand">€0.00</span></div>
        <div class="co-trust" data-i18n="co.trust">Free EU shipping over €60 · 30-day returns · Carbon-neutral delivery</div>
      </aside>
    </div>
  </div>
</section>

<!-- ===== PRODUCT LIST (image grid) ===== -->
<section class="pl" id="product-list" aria-hidden="true">
  <div class="pl-inner">
    <div class="pl-head">
      <div>
        <div class="pl-eyebrow" data-i18n="list.eyebrow">Shop all</div>
        <h2 class="pl-title" data-i18n="list.title">The collection</h2>
      </div>
      <button class="pl-close" id="pl-close" data-i18n="list.close">Close</button>
    </div>
    <div class="pl-grid" id="pl-grid"></div>
  </div>
</section>

<!-- ===== PRODUCT DETAIL (3D + image) ===== -->
<section class="pd" id="product-detail" aria-hidden="true">
  <div class="pd-inner">
    <button class="pd-back" id="pd-back" data-i18n="detail.back">&larr; Back to list</button>
    <div class="pd-body">
      <div class="pd-media">
        <div class="pd-stage" id="pd-stage">
          <canvas id="pd-canvas"></canvas>
          <img class="pd-photo" id="pd-photo" alt="">
        </div>
        <div class="pd-toggle" role="group" aria-label="View mode">
          <button class="pd-toggle-btn active" id="pd-view-3d" data-i18n="detail.view3d">3D</button>
          <button class="pd-toggle-btn" id="pd-view-img" data-i18n="detail.viewphoto">Photo</button>
        </div>
      </div>
      <div class="pd-info">
        <div class="pd-eyebrow" id="pd-eyebrow">Ember &amp; Wick</div>
        <h2 class="pd-name" id="pd-name">Fig &amp; Cedar Candle</h2>
        <div class="pd-price" id="pd-price">€42.00</div>
        <p class="pd-desc" id="pd-desc"></p>
        <ul class="pd-meta" id="pd-meta"></ul>
        <button class="pd-add" id="pd-add"><span data-i18n="detail.add">Add to basket</span></button>
      </div>
    </div>
  </div>
</section>`;
