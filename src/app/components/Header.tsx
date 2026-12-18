// Persistent site header, now a real React component (previously innerHTML inside
// a single injected container). Navigation uses plain hash anchors so every menu is
// a genuine route that React mounts as its own page; the language menu and basket
// count are driven by the shared store so they persist across navigation.
import { useEffect, useRef, useState } from 'react';
import { LANGS } from '../../three/i18n';
import { useApp } from '../store';

export function Header() {
  const { t, lang, count, setLanguage } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  // Close the language dropdown on any outside click.
  useEffect(() => {
    if (!menuOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, [menuOpen]);

  const current = LANGS.find((l) => l.id === lang) || LANGS[0];

  return (
    <>
      <nav className="nav" aria-label="Main navigation">
        <ul className="nav-left">
          <li><a href="#/shop">{t('nav.shop')}</a></li>
          <li><a href="#/read">{t('nav.read')}</a></li>
          <li><a href="#/stores">{t('nav.stores')}</a></li>
          <li><a href="#/search">{t('nav.search')}</a></li>
        </ul>
        <div className="nav-right">
          <div className={'lang' + (menuOpen ? ' open' : '')} ref={langRef} role="group" aria-label="Language">
            <button
              className="lang-trigger" type="button"
              aria-haspopup="true" aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <svg className="lang-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" /></svg>
              <span className="lang-current">{current.short}</span>
              <svg className="lang-caret" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
            </button>
            <ul className="lang-menu" role="menu">
              {LANGS.map((l) => (
                <li role="none" key={l.id}>
                  <button
                    className="lang-opt" role="menuitemradio" type="button"
                    aria-checked={l.id === lang}
                    onClick={() => { setLanguage(l.id); setMenuOpen(false); }}
                  >{l.label}</button>
                </li>
              ))}
            </ul>
          </div>
          <a href="#/cart" className="nav-login">{t('nav.login')}</a>
          <a href="#/cart" className="basket-wrap" aria-label={t('nav.basket')}>
            <span className="basket-label">{t('nav.basket')}</span>
            <span className={'basket-dot' + (count > 0 ? ' has-items' : '')}><span className="count">{count || ''}</span></span>
          </a>
        </div>
      </nav>
      <a className="logo" href="#/">Ember &amp; Wick</a>
    </>
  );
}
