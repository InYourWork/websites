import config from '../content/config.json';
import { routeHref } from '../static-routing';
import { useApp } from '../app/store';
import { STORES } from '../content/catalog';

export function StoresPage() {
  const { t } = useApp();
  return (
    <div className="pl-inner">
      <div className="pl-head">
        <div>
          <div className="pl-eyebrow">{t('stores.eyebrow')}</div>
          <h2 className="pl-title">{t('stores.title')}</h2>
        </div>
        <a className="pl-close" href={routeHref({ name: 'home' })}>{t('stores.back')}</a>
      </div>
      <p className="st-lead">{t('stores.tag')}</p>
      <div className="st-grid">
        {STORES.map((s) => (
          <div className="st-card" key={s.name}>
            <div className="st-city">{config.brand} — {s.name}</div>
            <div className="st-row"><span className="st-k">{t('stores.address')}</span><span className="st-v">{s.address}<br />{s.city}</span></div>
            <div className="st-row"><span className="st-k">{t('stores.hours')}</span><span className="st-v">{s.hours}</span></div>
            <div className="st-row"><span className="st-k">{t('stores.phone')}</span><span className="st-v">{s.phone}</span></div>
            <a className="st-more" href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(s.address + " " + s.city)} target="_blank" rel="noreferrer">{t('stores.visit')}</a>
          </div>
        ))}
      </div>
    </div>
  );
}
