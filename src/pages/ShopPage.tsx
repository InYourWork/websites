import { PRODUCTS } from '../content/catalog';
import { useApp, useImageTick } from '../app/store';
import { routeHref } from '../static-routing';

const KEYS = Object.keys(PRODUCTS);

export function ShopPage() {
  const { t, prod } = useApp();
  const images = useImageTick();
  return (
    <div className="pl-inner">
      <div className="pl-head">
        <div>
          <div className="pl-eyebrow">{t('list.eyebrow')}</div>
          <h2 className="pl-title">{t('list.title')}</h2>
        </div>
        <a className="pl-close" href={routeHref({ name: 'home' })}>{t('list.close')}</a>
      </div>
      <div className="pl-grid">
        {KEYS.map((k) => {
          const pl = prod(k);
          return (
            <a className="pl-card" key={k} href={routeHref({ name: 'product', key: k })}>
              <div className="pl-card-img">
                {images[k] ? <img src={images[k]} alt={pl.name} /> : null}
              </div>
              <div className="pl-card-info">
                <div className="pl-card-name">{pl.name}</div>
                <div className="pl-card-price">{PRODUCTS[k as keyof typeof PRODUCTS].price}</div>
                <div className="pl-card-cta">{t('list.view')}</div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
