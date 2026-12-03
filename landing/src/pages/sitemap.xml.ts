import type { APIRoute } from 'astro';

const pages = ['/', '/download/', '/connect/', '/remote-file-access/', '/privacy/', '/security/', '/support/', '/terms/'];

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Set the Astro site URL before building the sitemap.');
  const urls = pages.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`);
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
