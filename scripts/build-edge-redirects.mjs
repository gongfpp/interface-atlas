import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Only canonical HTML routes in this build. Never redirect a file, API or unknown slug.
const dir = process.argv[2];
const xml = readFileSync(join(dir, 'sitemap-0.xml'), 'utf8');
const paths = [...xml.matchAll(/<loc>https:\/\/atlas\.gongfpp\.icu(\/[a-z0-9/-]+)\/<\/loc>/g)].map(m => m[1]);
if (paths.length < 400) throw new Error('Unexpected sitemap format');
writeFileSync(join(dir, 'middleware.js'), [
  'const routes = new Set(' + JSON.stringify(paths) + ');',
  'export function middleware(context) {',
  '  const { pathname, search } = new URL(context.request.url);',
  '  return routes.has(pathname) ? context.redirect(pathname + "/" + search, 301) : context.next();',
  '}',
].join('\n'));
