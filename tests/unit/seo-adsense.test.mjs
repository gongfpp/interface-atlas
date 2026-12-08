import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (rel) => readFileSync(new URL(`../../${rel}`, import.meta.url), 'utf8');

test('BaseLayout outputs OG, Twitter Card, x-default hreflang, JSON-LD and env-gated AdSense account meta', () => {
  const layout = read('src/layouts/BaseLayout.astro');
  assert.match(layout, /hreflang="zh-CN"/);
  assert.match(layout, /hreflang="en"/);
  assert.match(layout, /hreflang="x-default"/);
  assert.match(layout, /property="og:title"/);
  assert.match(layout, /property="og:description"/);
  assert.match(layout, /property="og:url"/);
  assert.match(layout, /name="twitter:card"/);
  assert.match(layout, /application\/ld\+json/);
  assert.match(layout, /name="google-adsense-account"/);
  assert.match(layout, /PUBLIC_ADSENSE_CLIENT/);
});

test('English concept, style, category, gallery and search pages keep English branding and bidirectional hreflang', () => {
  const conceptDetail = read('src/components/ConceptDetail.astro');
  const atlasPage = read('src/components/atlas/AtlasPage.astro');
  assert.doesNotMatch(conceptDetail, /\$\{defaultTitle\} · 界面图谱/);
  assert.doesNotMatch(atlasPage, /\$\{d\.name\[locale\]\} · 界面图谱/);
  assert.match(conceptDetail, /buildArticleJsonLd/);
  assert.match(atlasPage, /buildArticleJsonLd/);

  for (const file of [
    'src/pages/en/[type]/index.astro',
    'src/pages/en/gallery/index.astro',
    'src/pages/en/gallery/[id].astro',
    'src/pages/en/search.astro',
  ]) {
    assert.match(read(file), /enPath=/, `${file} should pass enPath for bidirectional hreflang`);
  }

  for (const file of ['src/pages/404.astro', 'src/pages/en/404.astro']) {
    assert.match(read(file), /\bnoindex\b/, `${file} should set noindex`);
  }
});

test('robots.txt disallows internal preview routes and ads.txt supports PUBLIC_ADSENSE_CLIENT', () => {
  const robots = read('src/pages/robots.txt.ts');
  for (const route of ['/viewport', '/style-scenes/', '/style-covers/', '/en/viewport']) {
    assert(robots.includes(route), `robots.txt.ts should disallow ${route}`);
  }
  const adsTxt = read('src/pages/ads.txt.ts');
  assert.match(adsTxt, /PUBLIC_ADSENSE_CLIENT/);
  assert.match(adsTxt, /f08c47fec0942fa0/);
});
