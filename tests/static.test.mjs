import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { renderPages } from '../.ssg/entry-server.js';
const root = resolve('dist');
const pages = renderPages();
test('generated pages contain localized content, metadata, assets and valid links', async () => {
  for (const page of pages) {
    const html = await readFile(join(root, page.path, 'index.html'), 'utf8');
    assert.ok(html.includes(`lang="${page.locale}"`), page.path);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.match(html, /<h[12][^>]*>[^<]+/);
    assert.ok(!html.includes('href="#/'), page.path);
    assert.ok(!html.includes('website-sdk.js'), page.path);
    const base = new URL(page.path, 'https://example.test/nested/site/');
    for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      const url = new URL(match[1].replaceAll('&amp;', '&'), base);
      if (url.origin !== base.origin) continue;
      assert.ok(url.pathname.startsWith('/nested/site/'), url.href);
      const relative = decodeURIComponent(url.pathname.slice('/nested/site/'.length));
      const path = join(root, relative, relative.endsWith('/') ? 'index.html' : '');
      await access(path);
    }
  }
});
test('enabled locales have matching translation keys and product identities', async () => {
  const config = JSON.parse(await readFile('src/content/config.json', 'utf8'));
  const dictionaries = await Promise.all(config.locales.map(async locale => JSON.parse(await readFile('src/content/locales/' + locale + '.json', 'utf8'))));
  for (const content of dictionaries) {
    assert.deepEqual(Object.keys(content.strings).sort(), Object.keys(dictionaries[0].strings).sort());
    assert.deepEqual(Object.keys(content.products).sort(), Object.keys(dictionaries[0].products).sort());
    assert.ok(Object.values(content.strings).every(value => typeof value === 'string' && value.trim()));
  }
});

test('store headings use the configured brand in every locale', async () => {
  const config = JSON.parse(await readFile('src/content/config.json', 'utf8'));
  const brand = config.brand.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#x27;');
  const stores = pages.filter(page => page.path.endsWith('stores/'));
  assert.equal(stores.length, config.locales.length);
  for (const page of stores) {
    const html = await readFile(join(root, page.path, 'index.html'), 'utf8');
    const headings = [...html.matchAll(/class="st-city">(.*?)<\/div>/g)];
    assert.ok(headings.length > 0);
    for (const [, heading] of headings) assert.ok(heading.replaceAll('<!-- -->', '').startsWith(brand + ' — '), heading);
  }
});
