import { routeHref } from '../static-routing';
import config from '../content/config.json';
import { useApp } from '../app/store';

export function Footer() {
  const { t } = useApp();
  const year = new Date().getFullYear();
  return (
    <footer className="page-foot">
      <div className="page-foot-inner">
        <div className="page-foot-brand">
          <span className="page-foot-logo">{config.brand}</span>
          <p className="page-foot-tag">{t('footer.tag')}</p>
        </div>
        <div className="page-foot-cols">
          <div className="page-foot-col">
            <h4>{t('footer.shop')}</h4>
            <a href={routeHref({ name: 'list' })}>{t('nav.shop')}</a>
            <a href={routeHref({ name: 'search' })}>{t('nav.search')}</a>
            <a href={routeHref({ name: 'cart' })}>{t('nav.basket')}</a>
          </div>
          <div className="page-foot-col">
            <h4>{t('footer.about')}</h4>
            <a href={routeHref({ name: 'read' })}>{t('nav.read')}</a>
            <a href={routeHref({ name: 'stores' })}>{t('nav.stores')}</a>
          </div>
        </div>
      </div>
      <div className="page-foot-base">© {year} {config.brand}</div>
    </footer>
  );
}
