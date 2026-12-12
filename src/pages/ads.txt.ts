import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const raw = import.meta.env.PUBLIC_ADSENSE_CLIENT?.trim();
  const publisherId = site?.origin === 'https://atlas.gongfpp.icu' &&
    !import.meta.env.PUBLIC_CANONICAL_SITE_URL && import.meta.env.PUBLIC_PREVIEW !== 'true' &&
    raw && /^ca-pub-\d{16}$/.test(raw) ? raw.slice(3) : '';
  const body = publisherId
    ? `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`
    : '# No advertising inventory on this host.\n';
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
