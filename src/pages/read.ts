// Read / journal content page reached from the top navigation. Static editorial
// markup driven entirely by data-i18n keys (see i18n.ts). Reuses the shared
// fixed-overlay shell (.pl / .pl-inner / .pl-head) used by the product list.
export const READ_MARKUP = `<!-- Read / journal page (nav content page) -->
<section class="pl" id="page-read" aria-hidden="true">
  <div class="pl-inner">
    <div class="pl-head">
      <div>
        <div class="pl-eyebrow" data-i18n="read.eyebrow">The Ember Files</div>
        <h2 class="pl-title" data-i18n="read.title">Read</h2>
      </div>
      <button class="pl-close" id="read-close" data-i18n="read.back">Back home</button>
    </div>
    <p class="rd-lead" data-i18n="read.lead">Stories, rituals and notes from our atelier — a look behind every scent we pour.</p>
    <article class="rd-feat">
      <div class="rd-feat-img" aria-hidden="true"></div>
      <div class="rd-feat-body">
        <div class="rd-tag" data-i18n="read.featured">Featured Story</div>
        <h3 class="rd-feat-title" data-i18n="read.feat.title">The craft of slow fragrance</h3>
        <p class="rd-excerpt" data-i18n="read.feat.excerpt">Hand-poured in small batches, every Ember & Wick scent begins with raw botanicals.</p>
        <span class="rd-meta" data-i18n="read.feat.meta">Nov 2025 · 6 min read</span>
      </div>
    </article>
    <div class="rd-grid">
      <article class="rd-card">
        <div class="rd-card-img" aria-hidden="true"></div>
        <div class="rd-tag" data-i18n="read.c1.tag">Journal</div>
        <h4 class="rd-title" data-i18n="read.c1.title">Notes on amber &amp; smoke</h4>
        <p class="rd-excerpt" data-i18n="read.c1.excerpt">Why our signature base lingers longer than most.</p>
        <span class="rd-meta" data-i18n="read.c1.meta">Oct 2025 · 4 min read</span>
      </article>
      <article class="rd-card">
        <div class="rd-card-img" aria-hidden="true"></div>
        <div class="rd-tag" data-i18n="read.c2.tag">Rituals</div>
        <h4 class="rd-title" data-i18n="read.c2.title">Building an evening ritual</h4>
        <p class="rd-excerpt" data-i18n="read.c2.excerpt">Three ways to layer scent through your home.</p>
        <span class="rd-meta" data-i18n="read.c2.meta">Sep 2025 · 5 min read</span>
      </article>
      <article class="rd-card">
        <div class="rd-card-img" aria-hidden="true"></div>
        <div class="rd-tag" data-i18n="read.c3.tag">Ingredients</div>
        <h4 class="rd-title" data-i18n="read.c3.title">Sourcing sustainable waxes</h4>
        <p class="rd-excerpt" data-i18n="read.c3.excerpt">A cleaner, slower burn from farm to candle.</p>
        <span class="rd-meta" data-i18n="read.c3.meta">Aug 2025 · 7 min read</span>
      </article>
    </div>
    <div class="rd-cta">
      <button class="rd-btn" id="read-shop" data-i18n="read.shop">Shop the collection</button>
    </div>
  </div>
</section>
`;

export const readMeta = { name: 'read', route: '#read', sectionId: 'page-read', titleKey: 'meta.read' };
