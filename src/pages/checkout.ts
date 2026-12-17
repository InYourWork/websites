// Page: checkout
// Checkout: full multi-step delivery / payment / success flow (#checkout).
export const CHECKOUT_MARKUP = `<!-- ===== CHECKOUT (full flow) ===== -->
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

`;

export const checkoutMeta = {
  name: 'checkout',
  route: 'checkout',
  sectionId: 'checkout',
  titleKey: 'meta.checkout'
};

// Checkout page logic: money formatting and demo payment / email validation.
export const money = (n: number) => '\u20ac' + n.toFixed(2);
export function validEmail(v: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
export function luhn(num: string) { let s=0,alt=false; for(let i=num.length-1;i>=0;i--){let d=+num[i]; if(alt){d*=2; if(d>9)d-=9;} s+=d; alt=!alt;} return s%10===0 && num.length>=13; }
