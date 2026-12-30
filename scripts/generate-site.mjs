import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { renderSite } from '../dist-ssr/prerender.js';

const shell = await readFile('dist/index.html', 'utf8');
const { pages, sitemap } = renderSite();
for (const { path, locale, head, body } of pages) {
  const target = path === '/' ? 'dist/index.html' : 'dist' + path + '.html';
  const html = shell.replace('lang="zh-CN"', () => 'lang="' + locale + '"')
    .replace('<!-- page-head -->', () => head)
    .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
}
await writeFile('dist/sitemap.xml', sitemap);
