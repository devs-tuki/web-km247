import { MAXIMO_PESTANAS_PROPIAS } from "@/content/sitio";
import type { Contenido } from "./contenido";
import { VERSION_PRUEBA } from "./config";
import { vigente } from "./formato";

/** Páginas propias que existen hoy. El ejemplo, además, solo existe en la versión de prueba. */
export function propiasVisibles(c: Contenido) {
  return c.paginasPropias.filter((p) => vigente(p) && (!p.ejemplo || VERSION_PRUEBA));
}

/** Pestañas propias del menú: como máximo MAXIMO_PESTANAS_PROPIAS, en el orden del archivo. */
export function pestanasPropias(c: Contenido) {
  return propiasVisibles(c)
    .filter((p) => p.enMenu)
    .slice(0, MAXIMO_PESTANAS_PROPIAS);
}

/** Sin productos publicados, la tienda no aparece en el menú, el pie ni el buscador. */
export const tiendaVisible = (c: Contenido) => c.tienda.productos.some((x) => vigente(x));

export function notasVisibles(c: Contenido) {
  if (c.paginas.novedades?.publicado === false) return [];
  return c.notas.filter((n) => vigente(n)).sort((a, b) => (a.fecha < b.fecha ? 1 : -1));
}
