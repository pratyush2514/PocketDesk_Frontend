import type { APIRoute } from 'astro';
import guide from '../content/llms.md?raw';

export const GET: APIRoute = () =>
  new Response(guide, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
