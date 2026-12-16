// Static DOM shell for the hero page (nav, canvas, overlays, checkout).
// Rendered once by React; the three.js engine then binds to these ids, and all
// sections live on with CSS class toggles driven by the scene's state machine.
export const APP_MARKUP = `<div class="stage"></div>
<canvas id="gl" aria-label="Ember and Wick home scent collection"></canvas>
<canvas id="ghost"></canvas>

<nav class="nav" aria-label="Main navigation">
  <ul class="nav-left">
    <li><a id="nav-shop">Shop</a></li>
    <li><a>Read</a></li>
    <li><a>Stores</a></li>
    <li><a>Search</a></li>
  </ul>
  <div class="nav-right">
    <a>Login</a>
    <span class="basket-wrap" aria-label="Basket, 0 items">
      <span>Basket</span>
      <span class="basket-dot"><span class="count"></span></span>
    </span>
    <span class="sr-only" aria-live="polite" id="basket-announce"></span>
  </div>
</nav>

<h1 class="logo">Ember & Wick</h1>

<div class="hotspot" id="hotspot"></div>
<div class="add-chip" id="add-chip"><span class="add-chip-plus">+</span>Add to basket</div>

<section class="edit" id="edit-section">
  <div class="edit-block" id="edit-block">
    <div class="line-mask"><span class="edit-eyebrow"><span class="glyph">Scents for home</span></span></div>
    <div class="line-mask"><span class="edit-headline"><span class="glyph">Your quiet evening edit</span></span></div>
    <div class="edit-body">
      <div class="line-mask"><span class="glyph">We pair a slow-burning candle with a reed diffuser and votives</span></div>
      <div class="line-mask"><span class="glyph">in warm fig, cedar and vanilla notes for a slow, calm evening.</span></div>
    </div>
    <button class="edit-btn" id="edit-shop-btn"><span class="edit-btn-label">Shop the Set</span></button>
  </div>
</section>

<footer class="bar scene2" id="bar">
  <div class="bar-row">
    <div class="bar-price"><span class="glyph" id="bar-price">€42.00</span></div>
    <button class="bar-btn" id="bar-btn">
      <span class="bg"></span>
      <span class="label">Add to basket</span>
      <span class="label-added">Added</span>
    </button>
    <div class="bar-name"><span class="glyph" id="bar-name">Fig &amp; Cedar Candle</span></div>
  </div>
  <div class="progress"><div class="progress-seg" id="progress-seg"></div></div>
</footer>

<div class="cart-overlay" id="cart-overlay"></div>
<aside class="cart-panel" id="cart-panel" aria-hidden="true" aria-label="Your basket">
  <div class="cart-head">
    <span class="cart-title">Your basket</span>
    <button class="cart-close" id="cart-close" aria-label="Close basket">&times;</button>
  </div>
  <div class="cart-items" id="cart-items"></div>
  <div class="cart-empty" id="cart-empty">Your basket is empty.</div>
  <div class="cart-foot">
    <div class="cart-total"><span>Total</span><span id="cart-total">€0.00</span></div>
    <button class="cart-checkout" id="cart-checkout">Checkout</button>
  </div>
</aside>

<!-- ===== CHECKOUT (购物结算完整流程) ===== -->
<section class="co" id="checkout" aria-hidden="true" aria-label="Checkout">
  <div class="co-inner">
    <div class="co-top">
      <div class="co-brand">Ember &amp; Wick</div>
      <button class="co-close" id="co-close" aria-label="Close checkout">&times;</button>
    </div>
    <div class="co-steps" id="co-steps">
      <span class="dot" data-s="1"><b>1</b>Basket</span><span class="bar-line"></span>
      <span class="dot" data-s="2"><b>2</b>Delivery</span><span class="bar-line"></span>
      <span class="dot" data-s="3"><b>3</b>Payment</span>
    </div>
    <div class="co-body">
      <div class="co-main">
        <!-- Delivery -->
        <form class="co-form" id="co-delivery" novalidate>
          <h2 class="co-h">Delivery details</h2>
          <p class="co-sub">Where should we send your order? All prices include VAT.</p>
          <div class="co-field"><label class="co-label" for="co-email">Email</label><input class="co-input" id="co-email" type="email" autocomplete="email" placeholder="you@example.com"><div class="co-err" data-for="co-email"></div></div>
          <div class="co-field row2"><div><label class="co-label" for="co-first">First name</label><input class="co-input" id="co-first" autocomplete="given-name"><div class="co-err" data-for="co-first"></div></div><div><label class="co-label" for="co-last">Last name</label><input class="co-input" id="co-last" autocomplete="family-name"><div class="co-err" data-for="co-last"></div></div></div>
          <div class="co-field"><label class="co-label" for="co-addr">Address</label><input class="co-input" id="co-addr" autocomplete="street-address" placeholder="Street and number"><div class="co-err" data-for="co-addr"></div></div>
          <div class="co-field row2"><div><label class="co-label" for="co-city">City</label><input class="co-input" id="co-city" autocomplete="address-level2"><div class="co-err" data-for="co-city"></div></div><div><label class="co-label" for="co-zip">Postal code</label><input class="co-input" id="co-zip" autocomplete="postal-code"><div class="co-err" data-for="co-zip"></div></div></div>
          <div class="co-field"><label class="co-label">Shipping method</label><div id="co-ship-opts"></div></div>
          <div class="co-actions"><button type="button" class="co-btn ghost" id="co-back-basket">Back to basket</button><button type="submit" class="co-btn primary" id="co-to-payment">Continue to payment</button></div>
        </form>
        <!-- Payment -->
        <form class="co-form" id="co-payment" novalidate>
          <h2 class="co-h">Payment</h2>
          <p class="co-sub">This is a demo checkout — no real card is charged.</p>
          <div class="co-field"><label class="co-label">Payment method</label><div id="co-pay-opts"></div></div>
          <div class="co-field" id="co-card-fields"><label class="co-label" for="co-cardnum">Card number</label><input class="co-input" id="co-cardnum" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242"><div class="co-err" data-for="co-cardnum"></div><div class="co-field row2" style="margin-top:14px"><div><label class="co-label" for="co-exp">Expiry</label><input class="co-input" id="co-exp" autocomplete="cc-exp" placeholder="MM/YY"><div class="co-err" data-for="co-exp"></div></div><div><label class="co-label" for="co-cvc">CVC</label><input class="co-input" id="co-cvc" inputmode="numeric" autocomplete="cc-csc" placeholder="123"><div class="co-err" data-for="co-cvc"></div></div></div></div>
          <div class="co-actions"><button type="button" class="co-btn ghost" id="co-back-delivery">Back</button><button type="submit" class="co-btn primary" id="co-place">Place order</button></div>
        </form>
        <!-- Success -->
        <div class="co-success" id="co-success">
          <div class="co-check">&#10003;</div>
          <h2>Thank you — your order is placed</h2>
          <div class="co-order" id="co-order-id">Order EW-000000</div>
          <p class="co-sub" id="co-success-note">A confirmation has been sent to your email.</p>
          <div class="co-recap" id="co-recap"></div>
          <button type="button" class="co-btn primary" id="co-continue">Continue shopping</button>
        </div>
      </div>
      <aside class="co-sum" id="co-sum">
        <h3>Order summary</h3>
        <div class="co-sum-items" id="co-sum-items"></div>
        <div class="co-sum-line"><span>Subtotal</span><span id="co-subtotal">€0.00</span></div>
        <div class="co-sum-line" id="co-ship-line"><span>Shipping</span><span id="co-ship-cost">€4.90</span></div>
        <div class="co-sum-total"><span>Total</span><span class="tp" id="co-grand">€0.00</span></div>
        <div class="co-trust">Free EU shipping over €60 · 30-day returns · Carbon-neutral delivery</div>
      </aside>
    </div>
  </div>
</section>

<!-- ===== PRODUCT LIST (image grid) ===== -->
<section class="pl" id="product-list" aria-hidden="true">
  <div class="pl-inner">
    <div class="pl-head">
      <div>
        <div class="pl-eyebrow">Shop all</div>
        <h2 class="pl-title">The collection</h2>
      </div>
      <button class="pl-close" id="pl-close" aria-label="Close list">Close</button>
    </div>
    <div class="pl-grid" id="pl-grid"></div>
  </div>
</section>

<!-- ===== PRODUCT DETAIL (3D + image) ===== -->
<section class="pd" id="product-detail" aria-hidden="true">
  <div class="pd-inner">
    <button class="pd-back" id="pd-back">&larr; Back to list</button>
    <div class="pd-body">
      <div class="pd-media">
        <div class="pd-stage" id="pd-stage">
          <canvas id="pd-canvas"></canvas>
          <img class="pd-photo" id="pd-photo" alt="">
        </div>
        <div class="pd-toggle" role="group" aria-label="View mode">
          <button class="pd-toggle-btn active" id="pd-view-3d">3D</button>
          <button class="pd-toggle-btn" id="pd-view-img">Photo</button>
        </div>
      </div>
      <div class="pd-info">
        <div class="pd-eyebrow" id="pd-eyebrow">Ember &amp; Wick</div>
        <h2 class="pd-name" id="pd-name">Fig &amp; Cedar Candle</h2>
        <div class="pd-price" id="pd-price">€42.00</div>
        <p class="pd-desc" id="pd-desc"></p>
        <ul class="pd-meta" id="pd-meta"></ul>
        <button class="pd-add" id="pd-add"><span>Add to basket</span></button>
      </div>
    </div>
  </div>
</section>`;
