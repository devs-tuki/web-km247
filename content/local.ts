// El contenido del archivo, con la forma que guarda el protocolo (§50).
// Lo usa el sitio cuando no tiene conexión al protocolo (desarrollo, prueba) y
// es lo que se carga como versión 1 en el backoffice (npm run exportar).
import * as s from "./sitio";

export const contenidoLocal = {
  lugar: s.lugar,
  avisos: s.avisos,
  reservas: s.reservas,
  mensajesWhatsapp: s.mensajesWhatsapp,
  paginas: s.paginas,
  inicio: s.inicio,
  carta: { aviso: s.cartaAviso, secciones: s.carta },
  tour: s.tour,
  actividadesComun: s.actividadesComun,
  experiencias: s.experiencias,
  eventos: s.eventos,
  jardin: s.jardin,
  pasaporte: s.pasaporte,
  comoLlegar: s.comoLlegar,
  preguntas: s.preguntas,
  recorrido: s.recorrido,
  trabajo: s.trabajo,
  notas: s.notas,
  paginasPropias: s.paginasPropias,
  tienda: s.tienda,
};

export type Contenido = typeof contenidoLocal;
