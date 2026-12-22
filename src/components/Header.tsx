import { routeHref } from '../static-routing';
import config from '../content/config.json';
import { useEffect, useRef, useState } from 'react';
import { LANGS } from '../three/i18n';
import { useApp } from '../app/store';

export function Header() {
  const { t, lang, count, setLanguage } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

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
      <nav className="nav" aria-label={t('nav.label')}>
        <ul className="nav-left">
          <li><a href={routeHref({ name: 'list' })}>{t('nav.shop')}</a></li>
          <li><a href={routeHref({ name: 'read' })}>{t('nav.read')}</a></li>
          <li><a href={routeHref({ name: 'stores' })}>{t('nav.stores')}</a></li>
          <li><a href={routeHref({ name: 'search' })}>{t('nav.search')}</a></li>
        </ul>
        <div className="nav-right">
          <div className={'lang' + (menuOpen ? ' open' : '')} ref={langRef} role="group" aria-label={t('lang.label')}>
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
          <a href={routeHref({ name: 'cart' })} className="basket-wrap" aria-label={t('nav.basket')}>
            <span className="basket-label">{t('nav.basket')}</span>
            <span className={'basket-dot' + (count > 0 ? ' has-items' : '')}><span className="count">{count || ''}</span></span>
          </a>
        </div>
      </nav>
      <a className="logo" href={routeHref({ name: 'home' })}>{config.brand}</a>
    </>
  );
}
