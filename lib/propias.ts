import { MAXIMO_PESTANAS_PROPIAS } from "@/content/sitio";
import type { Contenido } from "./contenido";
import { VERSION_PRUEBA } from "./config";
import { vigente } from "./formato";

/** Páginas propias que existen hoy. El ejemplo solo existe en la versión de prueba. */
export function propiasVisibles(c: Contenido) {
  return c.paginasPropias.filter((p) => (p.ejemplo ? VERSION_PRUEBA : vigente(p)));
}

/** Pestañas propias del menú: como máximo MAXIMO_PESTANAS_PROPIAS, en el orden del archivo. */
export function pestanasPropias(c: Contenido) {
  return propiasVisibles(c)
    .filter((p) => p.enMenu)
    .slice(0, MAXIMO_PESTANAS_PROPIAS);
}

export function notasVisibles(c: Contenido) {
  return c.notas.filter((n) => vigente(n)).sort((a, b) => (a.fecha < b.fecha ? 1 : -1));
}
