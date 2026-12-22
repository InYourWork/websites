import config from '../content/config.json';
import type { LocaleContent, ProductCopy } from '../content/types';
import { currentLocale, currentRoute, routeHref } from '../static-routing';
export type Lang = string;
const modules = import.meta.glob<LocaleContent>('../content/locales/*.json', { eager: true, import: 'default' });
const dictionaries: Record<string, LocaleContent> = {};
for (const locale of config.locales) {
  const dictionary = modules['../content/locales/' + locale + '.json'];
  if (!dictionary) throw new Error('Missing locale: ' + locale);
  dictionaries[locale] = dictionary;
}
if (!config.locales.includes(config.defaultLocale)) throw new Error('Default locale must be enabled');
const labels: Record<string, { short: string; label: string }> = {
  'en-US': { short: 'EN', label: 'English' },
  'zh-CN': { short: '中文', label: '简体中文' },
  'ko-KR': { short: '한국어', label: '한국어' },
};
export const LANGS = config.locales.map(id => ({ id, ...(labels[id] || { short: id, label: id }) }));
let current = config.defaultLocale;
export function initLang(locale: string) {
  if (!dictionaries[locale]) throw new Error('Unsupported locale: ' + locale);
  current = locale;
}
export function getLang() { return current; }
export function setLang(locale: string) {
  if (dictionaries[locale]) window.location.assign(routeHref(currentRoute(), locale));
}
export function t(key: string): string {
  return (dictionaries[current].strings[key] || key).split('Ember & Wick').join(config.brand);
}
export function prod(key: string): ProductCopy { return dictionaries[current].products[key]; }
export function applyI18n(): void {
  document.documentElement.lang = current;
  for (const [attribute, target] of [['data-i18n', ''], ['data-i18n-ph', 'placeholder'], ['data-i18n-al', 'aria-label']]) {
    document.querySelectorAll<HTMLElement>('[' + attribute + ']').forEach(el => {
      const value = t(el.getAttribute(attribute)!);
      if (target) el.setAttribute(target, value); else el.textContent = value;
    });
  }
}
export function bootI18n(): string {
  initLang(currentLocale());
  if (typeof document !== 'undefined') applyI18n();
  return current;
}
