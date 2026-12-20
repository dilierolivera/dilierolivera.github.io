/**
 * Mapa del sitio para buscadores. Las rutas salen de los archivos de src/pages,
 * así que una página nueva aparece sola; la 404 queda fuera.
 */
import type { APIRoute } from 'astro';
import { rutasPublicas } from '../lib/rutas';

const paginas = Object.keys(import.meta.glob('./**/*.astro'));

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Falta `site` en astro.config.mjs: el mapa del sitio necesita URL absolutas');
  const urls = rutasPublicas(paginas).map((ruta) => `  <url><loc>${new URL(ruta, site).href}</loc></url>`);
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
