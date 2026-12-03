import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Set the Astro site URL before building robots.txt.');
  const robots = ['User-agent: *', 'Allow: /', '', `Sitemap: ${new URL('/sitemap.xml', site).href}`, ''].join('\n');
  return new Response(robots, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
