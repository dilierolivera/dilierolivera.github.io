/** Construye todas las rutas internas (páginas y archivos) respetando la ruta base del sitio. */
export function conBase(ruta: string, base: string = import.meta.env.BASE_URL): string {
  if (/^(https?:|mailto:|#)/i.test(ruta)) return ruta;
  return encodeURI(`${base.replace(/\/$/, '')}/${ruta.replace(/^\//, '')}`);
}

/**
 * Convierte archivos de src/pages ("./cv.astro", "./index.astro") en rutas públicas
 * ("/cv/", "/"), sin la 404 ni las páginas dinámicas, y ordenadas.
 */
export function rutasPublicas(archivos: readonly string[], base?: string): string[] {
  return archivos
    .map((archivo) => archivo.replace(/^\.\//, '').replace(/\.astro$/, ''))
    .filter((nombre) => nombre !== '404' && !nombre.includes('['))
    .map((nombre) => nombre.replace(/(^|\/)index$/, ''))
    .map((nombre) => conBase(nombre ? `/${nombre}/` : '/', base))
    .sort();
}

export function enlaceDoi(doi: string): string {
  return `https://doi.org/${encodeURI(doi).replace(/#/g, '%23').replace(/\?/g, '%3F')}`;
}
