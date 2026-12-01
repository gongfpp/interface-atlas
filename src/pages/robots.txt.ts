import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const sitemap = new URL(`${base}/sitemap-index.xml`, site ?? 'https://example.com');
  const publishSitemap = !import.meta.env.PUBLIC_CANONICAL_SITE_URL && import.meta.env.PUBLIC_PREVIEW !== 'true';
  return new Response(`User-agent: *\nAllow: /\n${publishSitemap ? `\nSitemap: ${sitemap.href}\n` : ''}`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
