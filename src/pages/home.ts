// Page: home
// Home / Browse: the two-stop horizontal axis — hero copy + centered add-to-basket. Same #edit-section, state toggled by poseT.
export const HOME_MARKUP = `<section class="edit" id="edit-section">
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

`;

export const homeMeta = {
  name: 'home',
  route: 'home',
  sectionId: 'edit-section',
  titleKey: 'meta.home'
};
