// robots.txt généré au build : l'adresse du sitemap suit SITE_URL (src/utils/domain.ts).
// Site ouvert à tous les robots, y compris ceux des moteurs de réponse IA.
import type { APIRoute } from 'astro';
import { absoluteUrl } from '../utils/seo';

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl(`${import.meta.env.BASE_URL}sitemap-index.xml`)}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
