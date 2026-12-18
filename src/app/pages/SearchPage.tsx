import { useState } from 'react';
import { PRODUCTS } from '../../three/data';
import { useApp, useImageTick } from '../store';
import { go } from '../../router';

// Search page — real component. Live client-side filter across localised fields,
// results rendered with the shared .pl-card vocabulary (same as the shop grid).
// t/prod come from the store context so results re-render on language change.
const KEYS = Object.keys(PRODUCTS);

export function SearchPage() {
  const { t, prod } = useApp();
  const images = useImageTick();
  const [q, setQ] = useState('');

  const query = q.trim().toLowerCase();
  const matched = query
    ? KEYS.filter((k) => {
        const ln = prod(k);
        const hay = [
          PRODUCTS[k as keyof typeof PRODUCTS].name,
          ln.name, ln.type, ln.series, ln.notes, ln.desc,
        ].join(' ').toLowerCase();
        return hay.indexOf(query) !== -1;
      })
    : KEYS;

  return (
    <div className="pl-inner">
      <div className="pl-head">
        <div>
          <div className="pl-eyebrow">{t('search.eyebrow')}</div>
          <h2 className="pl-title">{t('search.title')}</h2>
        </div>
        <a className="pl-close" href="#/">{t('search.back')}</a>
      </div>
      <div className="se-field">
        <input
          type="search"
          autoComplete="off"
          placeholder={t('search.placeholder')}
          value={q}
          autoFocus
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <div className="se-status">
        {!query ? t('search.hint')
          : matched.length === 0 ? t('search.none')
          : matched.length + ' ' + t(matched.length === 1 ? 'search.result' : 'search.results')}
      </div>
      <div className="se-results">
        {matched.map((k) => {
          const pl = prod(k);
          return (
            <div className="pl-card" key={k} onClick={() => go({ name: 'product', key: k })}>
              <div className="pl-card-img">
                {images[k] ? <img src={images[k]} alt={pl.name} /> : null}
              </div>
              <div className="pl-card-info">
                <div className="pl-card-name">{pl.name}</div>
                <div className="pl-card-price">{PRODUCTS[k as keyof typeof PRODUCTS].price}</div>
                <div className="pl-card-cta">{t('search.view')}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
