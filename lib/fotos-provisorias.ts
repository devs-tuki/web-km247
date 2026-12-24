// PROVISORIO: fotos tomadas del sitio actual (patagoniabariloche.com, Bitrix24), en la resolución
// en que hoy se publican. Solo rellenan lo que todavía no tiene foto cargada en el backoffice
// (Sitio web → Fotos): apenas la cuenta carga una, gana la del backoffice.
// Se borra este archivo (y public/provisorias/) cuando estén cargadas las fotos en alta de 24/7.
import type { Contenido } from "@/content/local";
import type { Foto } from "@/content/tipos";

const f = (archivo: string, alt: string): Foto => ({ src: `/provisorias/${archivo}.webp`, alt });

const FOTOS = {
  hero: f("hero", "El salón de KM 24.7 con las lamparitas encendidas y la cordillera nevada detrás de los ventanales"),
  salon: f("salon", "Mesas llenas en el salón principal, con ventanales al bosque"),
  sectores: f("sectores", "Sector cubierto sin reserva, con mesas de madera, barriles y una salamandra"),
  tour: f("tour", "Un guía explica el proceso de elaboración frente a un plano de la fábrica"),
  lago: f("lago-atardecer", "El lago y la cordillera al atardecer, vistos desde el parador"),
  bosque: f("aerea-bosque", "El parador visto desde el aire, rodeado de bosque, con los cerros detrás"),
  eventos: f("eventos", "Una pareja de novios camina entre invitados que les tiran pétalos, con el lago de fondo"),
  barra: f("barra", "La barra de cobre con las canillas de cerveza, llena de gente"),
  parador: f("aerea-parador", "Vista aérea del parador entre los árboles, con la cordillera nevada"),
};

const ESPACIOS: Record<string, Foto> = { salon: FOTOS.salon, mesa: FOTOS.salon, fabrica: FOTOS.tour, aventura: FOTOS.lago, "sin-reserva": FOTOS.sectores };
const DESTACADOS: Record<string, Foto> = {
  "/tour-cervecero/": FOTOS.tour,
  "/actividades/": FOTOS.lago,
  "/jardin-botanico/": FOTOS.bosque,
  "/eventos/": FOTOS.eventos,
};
const PAGINAS: Record<string, Foto> = {
  inicio: FOTOS.hero,
  tour: FOTOS.tour,
  actividades: FOTOS.lago,
  eventos: FOTOS.eventos,
  jardin: FOTOS.bosque,
  pasaporte: FOTOS.barra,
  trabajo: FOTOS.barra,
  "como-llegar": FOTOS.parador,
  comoLlegar: FOTOS.parador,
};

/** Completa con una foto provisoria la portada, las tarjetas y las páginas que no tienen foto propia. */
export function conFotosProvisorias(c: Contenido): Contenido {
  const paginas = Object.fromEntries(
    Object.entries(c.paginas).map(([clave, p]) => [clave, p.foto || !PAGINAS[clave] ? p : { ...p, foto: PAGINAS[clave] }]),
  ) as Contenido["paginas"];
  return {
    ...c,
    paginas,
    inicio: {
      ...c.inicio,
      espacios: c.inicio.espacios.map((e) => (e.foto || !ESPACIOS[e.id] ? e : { ...e, foto: ESPACIOS[e.id] })),
      destacados: c.inicio.destacados.map((d) => (d.foto || !DESTACADOS[d.href] ? d : { ...d, foto: DESTACADOS[d.href] })),
    },
  };
}
