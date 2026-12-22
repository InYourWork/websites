import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { renderPages } from '../.ssg/entry-server.js';
const shell = await readFile('dist/index.html', 'utf8');
const escape = value => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const pages = renderPages();
for (const page of pages) {
  let html = shell.replace(/<title>.*?<\/title>/, '<title>' + escape(page.title) + '</title>')
    .replace(/<html[^>]*>/, `<html lang="${page.locale}" class="no-js ${page.scene ? '' : 'route-page'}" translate="no">`)
    .replace('name="site-root" content="/"', `name="site-root" content="${page.root}"`)
    .replaceAll('="./assets/', '="' + page.root + 'assets/')
    .replace('<div id="root"></div>', () => '<div id="root">' + page.html + '</div>')
    .replace('</head>', `<meta name="description" content="${escape(page.description)}">\n` + page.alternates.map(item => `<link rel="alternate" hreflang="${item.locale}" href="${item.path}">`).join('\n') + '\n</head>');
  const folder = join('dist', page.path);
  await mkdir(folder, { recursive: true });
  await writeFile(join(folder, 'index.html'), html);
}
console.log(`Generated ${pages.length} static pages`);
