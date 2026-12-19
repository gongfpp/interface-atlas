import test from 'node:test';
import assert from 'node:assert/strict';
import { createSitemapSerializer } from '../../build/sitemap-lastmod.mjs';

const entries = [
  { collection: 'components', id: 'button', data: { status: 'published', updated: '2024-02-29' } },
  { collection: 'motion', id: 'scroll-reveal', data: { status: 'published' } },
  { collection: 'styles', id: 'minimalism', data: { status: 'draft', updated: '2025-05-01' } },
  { collection: 'gallery', id: 'menu-dropdown', data: { updated: '2025-06-01' } },
];

test('双语详情页使用同一条目的改写日期，支持根路径和 GitHub Pages 子路径', () => {
  for (const base of ['/', '/interface-atlas-web']) {
    const serialize = createSitemapSerializer(base, entries);
    const prefix = base === '/' ? '' : base;
    for (const locale of ['', '/en']) {
      const item = { url: `https://example.com${prefix}${locale}/components/button/` };
      assert.deepEqual(serialize(item), { ...item, lastmod: '2024-02-29T00:00:00.000Z' });
    }
    const gallery = serialize({ url: `https://example.com${prefix}/gallery/menu-dropdown/` });
    assert.equal(gallery.lastmod, '2025-06-01T00:00:00.000Z');
  }
});

test('缺少日期的详情、草稿和无独立日期的汇总页省略 lastmod', () => {
  const serialize = createSitemapSerializer('/', entries);
  for (const path of ['/', '/en/', '/components/', '/gallery/', '/compare/button/', '/styles/minimalism/', '/motion/scroll-reveal/']) {
    const item = { url: `https://example.com${path}` };
    assert.deepEqual(serialize(item), item);
  }
});
