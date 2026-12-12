import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const [, , dir, target] = process.argv;
const sha = process.env.PUBLIC_RELEASE_SHA;
assert.match(sha || '', /^[a-f0-9]{40}$/);
assert(['github', 'cloudflare', 'edgeone'].includes(target));
const primary = target === 'edgeone';
const origin = 'https://atlas.gongfpp.icu';
const base = target === 'github' ? '/interface-atlas-web' : '';
const read = path => readFileSync(join(dir, path), 'utf8');
const check = (html, marker, path) => assert(html.includes(marker), target + ' ' + path + ' missing ' + marker);
const client = read('index.html').match(/name="google-adsense-account" content="ca-(pub-\d{16})"/)?.[1];
assert.equal(Boolean(client), primary);
assert.equal(/name="google-site-verification" content="[^"]+"/.test(read('index.html')), primary);
assert.equal(read('ads.txt').trim(), primary ? 'google.com, ' + client + ', DIRECT, f08c47fec0942fa0' : '# No advertising inventory on this host.');
assert.equal(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap-index.xml'), primary);
for (const name of ['sitemap-index.xml', 'sitemap-0.xml']) assert.equal(existsSync(join(dir, name)), primary);
for (const name of ['favicon.ico','atlas-share.png']) assert(existsSync(join(dir, name)));
const paths = new Set();
if (primary) {
  check(read('sitemap-index.xml'), '<loc>' + origin + '/sitemap-0.xml</loc>', '/sitemap-index.xml');
  for (const [, url] of read('sitemap-0.xml').matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const path = new URL(url).pathname;
    assert.equal(url, origin + path);
    assert(path.endsWith('/') && !paths.has(path), url);
    assert(!/^\/(?:en\/)?(?:404|board|search|saved|viewport|style-scenes|style-covers)\//.test(path), url);
    paths.add(path);
  }
  assert(paths.size > 400);
}
for (const prefix of ['/', '/en/']) {
  for (const slug of ['', 'about/', 'privacy/', 'styles/pixel-art/', 'compare/primary-display/', 'gallery/']) {
    const path = prefix + slug;
    if (primary) assert(paths.has(path), path);
    paths.add(path);
  }
  for (const slug of ['board', 'search', 'saved']) {
    const path = prefix + slug + '/';
    check(read(path + 'index.html'), 'name="robots" content="noindex, follow"', path);
  }
}
for (const path of paths) {
  const html = read(path + 'index.html');
  const zh = path.replace(/^\/en\//, '/');
  check(html, 'name="atlas-release" content="' + sha + '"', path);
  check(html, 'rel="canonical" href="' + origin + path + '"', path);
  for (const [locale, route] of [['en', '/en' + zh], ['zh-CN', zh]]) {
    check(html, 'hreflang="' + locale + '" href="' + origin + route + '"', path);
  }
  assert(!/adsbygoogle\.js|name="robots" content="noindex|https:\/\/gongfpp\.icu\/privacy/.test(html), path);
  assert.equal(html.includes('name="google-adsense-account"'), primary, path);
  if (zh === '/') check(html, 'href="' + base + path + 'privacy/"', path);
  if (zh === '/styles/pixel-art/') {
    const data = [...html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/g)].map(m => JSON.parse(m[1]));
    assert(data.some(d => d['@type'] === 'TechArticle' && d.url === origin + path));
    assert(data.some(d => d['@type'] === 'BreadcrumbList'));
    check(html, 'id="field-title"', path);
  }
  if (/^\/compare\/[^/]+\/$/.test(zh)) check(html, 'id="decision-case"', path);
}
console.log(target, sha, paths.size, 'pages verified');
