/** Permite indexar todo el sitio y señala el mapa del sitio. */
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const lineas = ['User-agent: *', 'Allow: /'];
  if (site) lineas.push(`Sitemap: ${new URL('sitemap.xml', site).href}`);
  return new Response(`${lineas.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
