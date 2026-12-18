// Stores / locations content page reached from the top navigation. The grid is
// painted at runtime from the STORES array (see HeroScene buildStores) so the
// address labels translate with the active language. Reuses the overlay shell.
export const STORES_MARKUP = `<!-- Stores page (nav content page) -->
<section class="pl" id="page-stores" aria-hidden="true">
  <div class="pl-inner">
    <div class="pl-head">
      <div>
        <div class="pl-eyebrow" data-i18n="stores.eyebrow">Visit us</div>
        <h2 class="pl-title" data-i18n="stores.title">Stores</h2>
      </div>
      <button class="pl-close" id="stores-close" data-i18n="stores.back">Back home</button>
    </div>
    <p class="st-lead" data-i18n="stores.tag">Our flagship rooms across Europe.</p>
    <div class="st-grid" id="stores-grid"></div>
  </div>
</section>
`;

export const storesMeta = { name: 'stores', route: '#stores', sectionId: 'page-stores', titleKey: 'meta.stores' };
