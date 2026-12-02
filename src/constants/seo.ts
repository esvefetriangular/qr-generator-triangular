/**
 * La herramienta es interna: no debe aparecer en Google ni en otros buscadores.
 * Archivo sin dependencias para poder importarlo también desde `next.config.ts`.
 */

/** `<meta name="robots">` y `<meta name="googlebot">` de todas las páginas. */
export const ROBOTS_METADATA = {
  index: false,
  follow: false,
  nocache: true,
  googleBot: {
    index: false,
    follow: false,
    noimageindex: true,
  },
} as const;

/** Cabecera HTTP equivalente; cubre también imágenes, SVG y demás archivos de /public. */
export const NO_INDEX_HEADER = {
  source: "/:path*",
  key: "X-Robots-Tag",
  value: "noindex, nofollow, noimageindex, noarchive",
} as const;
