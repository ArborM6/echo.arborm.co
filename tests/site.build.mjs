import { readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const read = path => readFileSync('dist/' + path, 'utf8');
const origin = 'https://echo.arborm.co';
const prefixes = { 'zh-CN': '', 'zh-TW': '/zh-hant', en: '/en' };
const paths = ['', '/photo-poem', '/daily-poem', '/support', '/privacy', '/terms', '/delete-account'];
const sitemap = read('sitemap.xml');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const html = path => read((path || '/index').slice(1) + '.html');

test('robots, sitemap and Search Console verification agree with the production host', () => {
  assert.ok(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'));
  assert.match(sitemap, /^<\?xml.*\n<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/);
  assert.deepEqual(urls.sort(), Object.values(prefixes).flatMap(base =>
    paths.map(path => origin + ((base + path) || '/'))).sort());
  const file = readdirSync('public').find(f => /^google[a-f0-9]+\.html$/.test(f));
  assert.ok(file);
  assert.equal(read(file).trim(), 'google-site-verification: ' + file);
});

test('every language has crawlable content, unique metadata and reciprocal links', () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const [locale, prefix] of Object.entries(prefixes)) {
    for (const path of paths) {
      const page = html(prefix + path);
      const url = origin + ((prefix + path) || '/');
      assert.ok(page.includes('<html lang="' + locale + '">'), url);
      assert.ok(page.includes('<link rel="canonical" href="' + url + '"'), url);
      assert.ok(page.includes('property="og:url" content="' + url + '"'), url);
      assert.equal((page.match(/<h1\b/g) || []).length, 1, url);
      assert.match(page, /<main\b/);
      assert.doesNotMatch(page, /noindex|<!-- page-head -->|<div id="root"><\/div>/);
      titles.add(page.match(/<title>([^<]+)<\/title>/)[1]);
      descriptions.add(page.match(/name="description" content="([^"]+)"/)[1]);
      const schema = JSON.parse(page.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
      assert.equal(schema.url, url);
      assert.equal(schema.inLanguage, locale);
      for (const [lang, base] of Object.entries({ 'zh-Hans': '', 'zh-Hant': '/zh-hant', en: '/en', 'x-default': '' })) {
        const target = (base + path) || '/';
        assert.ok(page.includes('hrefLang="' + lang + '" href="' + origin + target + '"'), url);
        assert.ok(page.includes('href="' + target + '"'), url);
      }
      for (const [, href] of page.matchAll(/<a\b[^>]*href="(\/[^"]*)"/g)) {
        const target = new URL(href, origin);
        assert.ok(urls.includes(origin + target.pathname), href);
        if (target.hash) assert.ok(html(target.pathname === '/' ? '' : target.pathname).includes('id="' + target.hash.slice(1) + '"'));
      }
    }
  }
  assert.equal(titles.size, urls.length);
  assert.equal(descriptions.size, urls.length);
});

test('both guides link to the correct localized download section', () => {
  for (const base of Object.values(prefixes)) {
    const home = html(base);
    assert.match(home, /apps\.apple\.com\/app\/.+?id6826781454/);
    assert.match(home, /play\.google\.com\/store\/apps\/details\?id=co\.arborm\.echo/);
    assert.match(home, /id="faq-panel-0"[^>]*><p[^>]*>[^<]+/);
    for (const guide of ['/photo-poem', '/daily-poem']) {
      assert.ok(home.includes('href="' + base + guide + '"'));
      assert.ok(html(base + guide).includes('href="' + (base || '/') + '#download"'));
    }
  }
});

test('confirmation has no indexable URL, language variants or token links', () => {
  const page = html('/delete-account/confirm');
  assert.match(page, /name="robots" content="noindex,nofollow"/);
  assert.match(page, /name="referrer" content="no-referrer"/);
  assert.doesNotMatch(page, /rel="canonical"|rel="alternate"|\?token=/);
  assert.doesNotMatch(sitemap, /confirm/);
});
