import { PRODUCTS } from '../../three/data';
import { useApp, useImageTick } from '../store';
import { go } from '../../router';

// Shop / product-list page — real component reusing the tuned .pl-* card classes
// (the same vocabulary the 3D list overlay uses), so styling stays identical.
// t/prod come from the store context so the grid re-renders on language change.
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
        <a className="pl-close" href="#/">{t('list.close')}</a>
      </div>
      <div className="pl-grid">
        {KEYS.map((k) => {
          const pl = prod(k);
          return (
            <div className="pl-card" key={k} onClick={() => go({ name: 'product', key: k })}>
              <div className="pl-card-img">
                {images[k] ? <img src={images[k]} alt={pl.name} /> : null}
              </div>
              <div className="pl-card-info">
                <div className="pl-card-name">{pl.name}</div>
                <div className="pl-card-price">{PRODUCTS[k as keyof typeof PRODUCTS].price}</div>
                <div className="pl-card-cta">{t('list.view')}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
