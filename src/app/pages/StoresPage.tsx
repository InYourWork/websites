import { useApp } from '../store';
import { STORES } from '../../three/data';

// Stores page — real component, mirroring the legacy card structure exactly
// (st-card > st-city + st-row×3 + st-more) so the tuned CSS applies unchanged.
export function StoresPage() {
  const { t } = useApp();
  return (
    <div className="pl-inner">
      <div className="pl-head">
        <div>
          <div className="pl-eyebrow">{t('stores.eyebrow')}</div>
          <h2 className="pl-title">{t('stores.title')}</h2>
        </div>
        <a className="pl-close" href="#/">{t('stores.back')}</a>
      </div>
      <p className="st-lead">{t('stores.tag')}</p>
      <div className="st-grid">
        {STORES.map((s) => (
          <div className="st-card" key={s.name}>
            <div className="st-city">{s.name}</div>
            <div className="st-row"><span className="st-k">{t('stores.address')}</span><span className="st-v">{s.address}<br />{s.city}</span></div>
            <div className="st-row"><span className="st-k">{t('stores.hours')}</span><span className="st-v">{s.hours}</span></div>
            <div className="st-row"><span className="st-k">{t('stores.phone')}</span><span className="st-v">{s.phone}</span></div>
            <div className="st-more">{t('stores.visit')}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
