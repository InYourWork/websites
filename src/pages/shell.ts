// Page: shell
// Common shell (stage, WebGL canvases, nav + language dropdown, logo, hotspot, add-chip). Lives on every page.
export const SHELL_MARKUP = `<div class="stage"></div>
<canvas id="gl" aria-label="Ember and Wick home scent collection"></canvas>
<canvas id="ghost"></canvas>

<nav class="nav" aria-label="Main navigation">
  <ul class="nav-left">
    <li><a id="nav-shop" data-i18n="nav.shop">Shop</a></li>
    <li><a id="nav-read" data-i18n="nav.read">Read</a></li>
    <li><a id="nav-stores" data-i18n="nav.stores">Stores</a></li>
    <li><a id="nav-search" data-i18n="nav.search">Search</a></li>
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

`;

export const shellMeta = {
  name: 'shell'
};
