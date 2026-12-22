import { useEffect, useState } from 'react';
import { PageShell } from './PageShell';
import { ShopPage } from '../pages/ShopPage';
import config from '../content/config.json';
import { SHELL_MARKUP } from '../three/markup/shell';
import { HOME_MARKUP } from '../three/markup/home';
import { LANGS, getLang, t } from '../three/i18n';
import { routeHref } from '../static-routing';
function escape(value: string): string {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!);
}
function markup(): string {
  let html = SHELL_MARKUP + HOME_MARKUP;
  html = html.replace('aria-label="Main navigation"', 'aria-label="' + escape(t('nav.label')) + '"').replace('aria-label="Language"', 'aria-label="' + escape(t('lang.label')) + '"');
  html = html.replace(/(<[^>]+data-i18n="([^"]+)"[^>]*>)[^<]*/g, (_, open, key) => open + escape(t(key)));
  html = html.replace(/Ember & Wick/g, escape(config.brand));
  html = html.replace(/<a data-i18n="nav.login">.*?<\/a>/, '');
  html = html.replace(/<ul class="lang-menu"[^>]*>[\s\S]*?<\/ul>/, '<ul class="lang-menu" id="lang-menu" role="menu">' + LANGS.map(lang =>
    `<li role="none"><button class="lang-opt" role="menuitemradio" aria-checked="${lang.id === getLang()}" data-lang="${lang.id}" type="button">${escape(lang.label)}</button></li>`,
  ).join('') + '</ul>');
  html = html.replace(/(<span class="lang-current"[^>]*>).*?<\/span>/, '$1' + escape(LANGS.find(lang => lang.id === getLang())!.short) + '</span>');
  for (const name of ['shop', 'read', 'stores', 'search'] as const) {
    html = html.replace(`id="nav-${name}"`, `id="nav-${name}" href="${escape(routeHref({ name: name === 'shop' ? 'list' : name }))}"`);
  }
  html = html.replace('class="basket-wrap"', 'class="basket-wrap" href="' + escape(routeHref({ name: 'cart' })) + '"');
  return html;
}
export function HomeEngine() {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let cancelled = false;
    import('../three/HeroScene').then(({ initEmberWick }) => { if (!cancelled) initEmberWick(); }).catch(error => {
      if (cancelled) return;
      console.error('Scene initialization failed', error);
      document.body.classList.remove('pre');
      setFailed(true);
    });
    return () => { cancelled = true; };
  }, []);
  if (failed) return <PageShell>
    <section className="pl-inner">
      <div className="pl-eyebrow">{t('hero.eyebrow')}</div>
      <h1 className="pl-title">{t('hero.headline')}</h1>
      <p>{t('hero.body1')} {t('hero.body2')}</p>
      <a className="pl-close" href={routeHref({ name: 'list' })}>{t('hero.shopset')}</a>
    </section>
    <ShopPage />
  </PageShell>;
  return <div id="home-layer" dangerouslySetInnerHTML={{ __html: markup() }} />;
}
