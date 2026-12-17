// Page: shop
// Shop list: image grid of the whole collection (#product-list).
export const SHOP_MARKUP = `<!-- ===== PRODUCT LIST (image grid) ===== -->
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

`;

export const shopMeta = {
  name: 'shop',
  route: 'list',
  sectionId: 'product-list',
  titleKey: 'meta.list'
};
