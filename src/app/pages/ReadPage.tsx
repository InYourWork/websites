import { useApp } from '../store';

// Read page — real component (the editorial/journal route). Mirrors the tuned
// structure of the legacy overlay markup so every existing CSS rule applies.
const CARDS = ['read.c1', 'read.c2', 'read.c3'];

export function ReadPage() {
  const { t } = useApp();
  return (
    <div className="pl-inner">
      <div className="pl-head">
        <div>
          <div className="pl-eyebrow">{t('read.eyebrow')}</div>
          <h2 className="pl-title">{t('read.title')}</h2>
        </div>
        <a className="pl-close" href="#/">{t('read.back')}</a>
      </div>
      <p className="rd-lead">{t('read.lead')}</p>
      <article className="rd-feat">
        <div className="rd-feat-img" aria-hidden="true" />
        <div className="rd-feat-body">
          <div className="rd-tag">{t('read.featured')}</div>
          <h3 className="rd-feat-title">{t('read.feat.title')}</h3>
          <p className="rd-excerpt">{t('read.feat.excerpt')}</p>
          <span className="rd-meta">{t('read.feat.meta')}</span>
        </div>
      </article>
      <div className="rd-grid">
        {CARDS.map((k) => (
          <a className="rd-card" href="#/read" key={k}>
            <div className="rd-card-img" aria-hidden="true" />
            <div className="rd-tag">{t(k + '.tag')}</div>
            <h4 className="rd-title">{t(k + '.title')}</h4>
            <p className="rd-excerpt">{t(k + '.excerpt')}</p>
            <span className="rd-meta">{t(k + '.meta')}</span>
          </a>
        ))}
      </div>
      <div className="rd-cta">
        <a className="rd-btn" href="#/list">{t('read.shop')}</a>
      </div>
    </div>
  );
}
