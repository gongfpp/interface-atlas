import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  const raw = import.meta.env.PUBLIC_ADSENSE_CLIENT?.trim();
  const publisherId = raw ? raw.replace(/^ca-/, '') : '';
  const body = publisherId
    ? `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`
    : '# AdSense not configured yet. Set PUBLIC_ADSENSE_CLIENT (e.g. ca-pub-xxxxxxxxxxxxxxxx) to publish ads.txt.\n';
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
