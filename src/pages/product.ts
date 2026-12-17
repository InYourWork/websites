// Page: product
// Product detail: 3D + photo viewer (#product-detail).
export const PRODUCT_MARKUP = `<!-- ===== PRODUCT DETAIL (3D + image) ===== -->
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

export const productMeta = {
  name: 'product',
  route: 'product',
  sectionId: 'product-detail',
  titleKey: 'meta.product'
};
