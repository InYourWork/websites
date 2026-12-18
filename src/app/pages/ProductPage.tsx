import { PRODUCTS } from '../../three/data';
import { t, prod } from '../../three/i18n';
import { useApp, useImageTick } from '../store';
import { go } from '../../router';

// Product detail page — a real routed React component. Reuses the tuned .pd-* layout
// (two-column photo + copy). The photo comes from the shared store cache the 3D hero
// fills after rendering each model, so it stays in sync with the scene.
export function ProductPage({ k }: { k: string }) {
  const { add } = useApp();
  const images = useImageTick();
  const p = PRODUCTS[k as keyof typeof PRODUCTS];
  const ln = prod(k);

  if (!p) {
    return (
      <div className="pd-inner">
        <button className="pd-back" onClick={() => go({ name: 'list' })}>← {t('detail.back')}</button>
        <h2 className="pd-name">{t('search.none')}</h2>
      </div>
    );
  }

  return (
    <div className="pd-inner">
      <button className="pd-back" onClick={() => go({ name: 'list' })}>← {t('detail.back')}</button>
      <div className="pd-body">
        <div className={'pd-stage' + (images[k] ? ' show-img' : '')}>
          {images[k] ? <img className="pd-photo" src={images[k]} alt={ln.name} /> : null}
        </div>
        <div>
          <div className="pd-eyebrow">{ln.series}</div>
          <h2 className="pd-name">{ln.name}</h2>
          <div className="pd-price">{p.price}</div>
          <p className="pd-desc">{ln.desc}</p>
          <ul className="pd-meta">
            <li><span>{t('detail.format')}</span><span>{ln.format}</span></li>
            <li><span>{t('detail.burn')}</span><span>{ln.burn}</span></li>
            <li><span>{t('detail.wax')}</span><span>{ln.wax}</span></li>
            <li><span>{t('detail.notes')}</span><span>{ln.notes}</span></li>
          </ul>
          <button className="pd-add" onClick={() => add(k)}>{t('detail.add')}</button>
          <div style={{ marginTop: 12 }}>
            <button className="pd-add" style={{ background: '#9a7b3f' }}
              onClick={() => { add(k); go({ name: 'checkout' }); }}>{t('cart.checkout')}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
