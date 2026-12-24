// Páginas ocultas: la cuenta las marca en el backoffice ("Publicada" u "Oculta").
// Una página oculta no existe (404) y nada del sitio la enlaza.
import { notFound } from "next/navigation";
import { SLUGS_RESERVADOS } from "@/content/sitio";
import type { Contenido } from "./contenido";
import { notasVisibles, propiasVisibles, tiendaVisible } from "./propias";

/** Sin la marca (contenido guardado antes de que existiera), la página está publicada. */
export const publicada = (p?: { publicado?: boolean | null }) => p?.publicado !== false;

/** Va al principio de cada página fija. */
export function exigirPublicada(p?: { publicado?: boolean | null }) {
  if (!publicada(p)) notFound();
}

/** Si un enlace interno lleva a una página que hoy no se muestra. Los de afuera nunca. */
export function rutaOculta(c: Contenido, href: string): boolean {
  if (!href.startsWith("/")) return false;
  const [primero = "", segundo] = href.split(/[?#]/)[0].split("/").filter(Boolean);
  const fija = Object.values(c.paginas).find((p) => p.ruta === (primero ? `/${primero}/` : "/"));
  if (fija) {
    if (!publicada(fija)) return true;
    if (primero === "tienda") return !tiendaVisible(c);
    if (primero === "novedades" && segundo) return !notasVisibles(c).some((n) => n.slug === segundo);
    return false;
  }
  if (!primero || segundo || SLUGS_RESERVADOS.includes(primero)) return false;
  return !propiasVisibles(c).some((p) => p.slug === primero);
}

/** El contenido sin los enlaces a páginas ocultas: tarjetas de la portada, franja y botones. */
export function sinEnlacesOcultos(c: Contenido): Contenido {
  const va = (href?: string | null) => !href || !rutaOculta(c, href);
  const sinBoton = <T extends { boton?: { href: string } | null }>(b: T): T => (va(b.boton?.href) ? b : { ...b, boton: undefined });
  const bloques = <T extends { boton?: { href: string } | null; tarjetas?: { boton?: { href: string } | null }[] }>(lista: T[]): T[] =>
    lista.map((b) => ({ ...sinBoton(b), ...(b.tarjetas ? { tarjetas: b.tarjetas.map(sinBoton) } : {}) }));
  return {
    ...c,
    inicio: {
      ...c.inicio,
      espacios: c.inicio.espacios
        .filter((e) => va(e.enlace?.href))
        .map((e) => (va(e.secundario?.href) ? e : { ...e, secundario: undefined })),
      destacados: c.inicio.destacados.filter((d) => va(d.href)),
    },
    notas: c.notas.map((n) => ({ ...n, bloques: bloques(n.bloques) })),
    paginasPropias: c.paginasPropias.map((p) => ({ ...p, bloques: bloques(p.bloques) })),
  };
}
