// Configuración del sitio. Se maneja con variables de entorno en Vercel.
// SITIO_INDEXAR=si solo el día del lanzamiento, con el dominio definitivo.

export const SITIO_URL = (process.env.SITIO_URL || "https://patagoniabariloche.com").replace(/\/$/, "");

/** Mientras no se lance, el sitio no se indexa y muestra lo que falta confirmar. */
export const INDEXAR = process.env.SITIO_INDEXAR === "si";
export const VERSION_PRUEBA = !INDEXAR;

export const SUFIJO_TITULO = "KM 24.7 Bariloche";
