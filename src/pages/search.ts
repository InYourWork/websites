// Search content page reached from the top navigation. The input filters PRODUCTS
// live (see HeroScene runSearch) across localised fields, so the same query works
// in any language. Reuses the fixed-overlay shell used by the other pages.
export const SEARCH_MARKUP = `<!-- Search page (nav content page) -->
<section class="pl" id="page-search" aria-hidden="true">
  <div class="pl-inner">
    <div class="pl-head">
      <div>
        <div class="pl-eyebrow" data-i18n="search.eyebrow">Find your scent</div>
        <h2 class="pl-title" data-i18n="search.title">Search</h2>
      </div>
      <button class="pl-close" id="search-close" data-i18n="search.back">Close</button>
    </div>
    <div class="se-field">
      <input type="search" id="search-input" autocomplete="off" data-i18n-ph="search.placeholder" placeholder="Search products, notes, scents...">
    </div>
    <div class="se-status" id="search-status"></div>
    <div class="se-results" id="search-results"></div>
  </div>
</section>
`;

export const searchMeta = { name: 'search', route: '#search', sectionId: 'page-search', titleKey: 'meta.search' };
