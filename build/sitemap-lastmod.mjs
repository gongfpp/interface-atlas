import { readdirSync, readFileSync } from 'node:fs';
import { load } from 'js-yaml';

const collections = ['components', 'patterns', 'styles', 'pages', 'motion', 'foundation', 'a11y', 'gallery'];

function* readEntries() {
  // Astro 配置在内容模块之外运行。读取相同的 YAML，日期由构建时的内容 schema 校验。
  for (const collection of collections) {
    const dir = new URL(`../src/content/${collection}/`, import.meta.url);
    for (const file of readdirSync(dir, { withFileTypes: true })) {
      if (!file.isFile() || !file.name.endsWith('.yaml')) continue;
      const data = load(readFileSync(new URL(file.name, dir), 'utf8'));
      yield { collection, id: data.slug || file.name.slice(0, -5), data };
    }
  }
}

export function createSitemapSerializer(base, entries = readEntries()) {
  const prefix = base === '/' ? '' : base;
  let lastmods;

  return (item) => {
    if (!lastmods) {
      lastmods = new Map();
      for (const { collection, id, data } of entries) {
        const status = data.status ?? (collection === 'gallery' ? 'published' : 'draft');
        if (status !== 'published' || data.updated === undefined) continue;
        const lastmod = new Date(`${data.updated}T00:00:00.000Z`).toISOString();
        lastmods.set(`${prefix}/${collection}/${id}`, lastmod);
        lastmods.set(`${prefix}/en/${collection}/${id}`, lastmod);
      }
    }

    const pathname = new URL(item.url).pathname.replace(/\/$/, '');
    const lastmod = lastmods.get(pathname);
    return lastmod ? { ...item, lastmod } : item;
  };
}
