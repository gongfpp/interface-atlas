import type { APIRoute } from 'astro';

const DISALLOW_PATHS = [
  '/viewport',
  '/style-scenes/',
  '/style-covers/',
  '/en/viewport',
  '/en/style-scenes/',
  '/en/style-covers/',
];

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const sitemap = new URL(`${base}/sitemap-index.xml`, site ?? 'https://example.com');
  const publishSitemap = !import.meta.env.PUBLIC_CANONICAL_SITE_URL && import.meta.env.PUBLIC_PREVIEW !== 'true';
  const disallowLines = DISALLOW_PATHS.map((p) => `Disallow: ${base}${p}`).join('\n');
  return new Response(
    `User-agent: *\nAllow: /\n${disallowLines}\n${publishSitemap ? `\nSitemap: ${sitemap.href}\n` : ''}`,
    {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    },
  );
};
