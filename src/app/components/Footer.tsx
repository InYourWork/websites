// Shared site footer, a real React component. Editorial, brand-toned, links that
// route like the header. Present on every non-home page (the home hero has its own
// bottom bar).
import { useApp } from '../store';

export function Footer() {
  const { t } = useApp();
  const year = new Date().getFullYear();
  return (
    <footer className="page-foot">
      <div className="page-foot-inner">
        <div className="page-foot-brand">
          <span className="page-foot-logo">Ember &amp; Wick</span>
          <p className="page-foot-tag">{t('footer.tag')}</p>
        </div>
        <div className="page-foot-cols">
          <div className="page-foot-col">
            <h4>{t('footer.shop')}</h4>
            <a href="#/shop">{t('nav.shop')}</a>
            <a href="#/search">{t('nav.search')}</a>
            <a href="#/cart">{t('nav.basket')}</a>
          </div>
          <div className="page-foot-col">
            <h4>{t('footer.about')}</h4>
            <a href="#/read">{t('nav.read')}</a>
            <a href="#/stores">{t('nav.stores')}</a>
          </div>
        </div>
      </div>
      <div className="page-foot-base">© {year} Ember &amp; Wick</div>
    </footer>
  );
}
