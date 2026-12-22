import { renderToString } from 'react-dom/server';
import App from './App';
import config from './content/config.json';
import { PRODUCTS } from './content/catalog';
import { PAGE_PATHS, localizedPath, setRenderContext } from './static-routing';
import type { Route } from './router';
import { bootI18n, prod, t } from './three/i18n';
export function renderPages() {
  const routes: Route[] = Object.keys(PAGE_PATHS).map(name => ({ name: name as Route['name'] }));
  routes.push(...Object.keys(PRODUCTS).map(key => ({ name: 'product' as const, key })));
  return config.locales.flatMap(locale => routes.map(route => {
    const path = localizedPath(route, locale);
    const depth = path.split('/').filter(Boolean).length;
    const root = depth ? '../'.repeat(depth) : './';
    setRenderContext(route, locale, root);
    bootI18n();
    const title = route.name === 'product' ? prod(route.key!).name + ' — ' + config.brand : t('meta.' + route.name);
    const description = route.name === 'product' ? prod(route.key!).desc : t('hero.body1') + ' ' + t('hero.body2');
    return { path, root, locale, title, description, scene: ['home', 'browse'].includes(route.name), html: renderToString(<App />), alternates: config.locales.map(language => ({ locale: language, path: root + localizedPath(route, language) })) };
  }));
}
