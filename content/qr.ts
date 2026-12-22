import type { Foto } from "./tipos";

/**
 * Los carteles con QR del parador: cada punto abre /qr/<punto>/ con una frase y preguntas para Malta.
 * El QR impreso solo lleva la dirección: la frase y las preguntas se cambian acá sin reimprimir.
 * Malta no sabe en qué cartel está la persona, así que cada pregunta se tiene que entender sola.
 * El `punto` no se cambia una vez impreso el cartel.
 */
export interface PuntoQr {
  punto: string;
  lugar: string;
  frase: string;
  bajada: string;
  preguntas: string[];
  foto: Foto;
}

const f = (archivo: string, alt: string): Foto => ({ src: `/provisorias/${archivo}.webp`, alt });

export const puntosQr: PuntoQr[] = [
  {
    punto: "entrada",
    lugar: "Entrada",
    frase: "¡Bienvenido al KM 24.7!",
    bajada: "Soy Malta, la asistente del parador. ¿Te ayudo a armar la visita?",
    preguntas: ["¿Qué puedo hacer hoy en el parador?", "¿Cómo funciona el ingreso al predio?", "Quiero reservar una mesa"],
    foto: f("aerea-parador", "Vista aérea del parador entre los árboles, con la cordillera nevada"),
  },
  {
    punto: "muelle",
    lugar: "Muelle",
    frase: "¿Y si salís a navegar el Moreno?",
    bajada: "Las navegaciones salen de este muelle. Soy Malta, preguntame lo que quieras.",
    preguntas: ["¿Qué navegaciones hay y cuánto salen?", "¿Qué incluye la navegación?", "Quiero salir a navegar"],
    foto: f("lago-atardecer", "El lago y la cordillera al atardecer, vistos desde el parador"),
  },
  {
    punto: "mesas",
    lugar: "Mesas",
    frase: "¿No sabés qué cerveza pedir?",
    bajada: "Soy Malta. Contame qué te gusta y te recomiendo una.",
    preguntas: ["Recomendame una cerveza", "¿Con qué plato acompaño la cerveza?", "¿Qué opciones sin TACC tienen?"],
    foto: f("barra", "La barra de cobre con las canillas de cerveza, llena de gente"),
  },
  {
    punto: "bicis",
    lugar: "Bicis",
    frase: "Recorré el Circuito Chico en e-bike",
    bajada: "Salidas guiadas en bicicleta eléctrica. Soy Malta, preguntame lo que quieras.",
    preguntas: ["¿Qué salidas en e-bike hay y cuánto salen?", "¿Qué incluye la salida en e-bike?", "Quiero reservar una salida en e-bike"],
    foto: f("aerea-bosque", "El parador visto desde el aire, rodeado de bosque, con los cerros detrás"),
  },
];
