// CONTENIDO DEL SITIO KM 24.7 (etapa 1: contenido fijo en el repo)
//
// Este archivo tiene todo el texto del sitio. Para cambiar un texto, un horario
// o apagar algo, se cambia acá y se publica solo. En la etapa 2 estos datos
// pasan al protocolo y se editan desde la pestaña Web del backoffice.
//
// Fuentes (relevadas el 14-dic-2026):
// - patagoniabariloche.com (portada, Jardín Botánico y sus subpáginas, Pasaporte,
//   recorrido virtual) y patagoniabariloche.bitrix24.site/landingQR/.
// - "Carta verano 2026" y "Alérgenos - carta primavera" (PDFs de la landing del QR).
// - Catálogo de experiencias de 24.7 Aventura, temporada 2026-27 (el cargado en Taakit).
// - Doc "Web KM 24.7 · Qué mejorar en SEO, GEO y UX/UI" (25-nov-2026).
//
// `null` = falta el dato: en la versión de prueba se ve "a confirmar".

import type {
  Aviso,
  Inicio,
  Tienda,
  Nota,
  PaginaPropia,
  Beneficio,
  Experiencia,
  FormatoTour,
  Lugar,
  Pagina,
  Planta,
  Pregunta,
  Proyecto,
  SeccionCarta,
} from "./tipos";

// ---------------------------------------------------------------------------
// Datos del lugar (en la etapa 2 los comparten la web, Malta y el protocolo)
// ---------------------------------------------------------------------------

export const lugar: Lugar = {
  // A confirmar por 24/7: hoy conviven seis variantes del nombre.
  nombre: "KM 24.7 Cervecería Patagonia",
  nombreCorto: "KM 24.7",
  frase:
    "KM 24.7 es el parador de Cervecería Patagonia en el kilómetro 24,7 del Circuito Chico, en San Carlos de Bariloche: cervecería con restaurante, tour cervecero, actividades al aire libre y jardín botánico de plantas nativas.",
  descripcionCorta:
    "Parador de Cervecería Patagonia en el Circuito Chico de Bariloche, con restaurante, tour cervecero, actividades y jardín botánico.",
  direccion: {
    calle: "Av. Ezequiel Bustillo km 24,7, Circuito Chico",
    localidad: "San Carlos de Bariloche",
    region: "Río Negro",
    codigoPostal: "8409",
    pais: "AR",
  },
  // Coordenadas de OpenStreetMap (nodo 4280299221). A confirmar.
  geo: { lat: -41.0701793, lng: -71.5381289, confirmado: false },
  telefono: "+54 294 445-0124", // PROVISORIO: de una nota vieja (La Nación), a confirmar
  // La web usa este número y el QR de mesa otro (2944 368337): hay que elegir uno.
  whatsapp: { numero: "5492944687582", confirmado: false },
  email: "info@patagoniabariloche.com", // PROVISORIO: inventado, a confirmar
  horarios: [
    // PROVISORIO: horarios inventados hasta que Heber los confirme (14-dic).
    { nombre: "Verano", desde: "12-15", hasta: "03-31", dias: [0, 1, 2, 3, 4, 5, 6].map((dia) => ({ dia, abre: "12:00", cierra: "23:30" })) },
    {
      nombre: "Resto del año",
      desde: "04-01",
      hasta: "12-14",
      dias: [0, 1, 2, 3, 4, 5, 6].map((dia) => ({ dia, abre: "12:00", cierra: dia === 5 || dia === 6 ? "23:30" : "22:00" })),
    },
  ],
  excepciones: [],
  redes: [
    { texto: "Instagram", href: "https://www.instagram.com/patagonia.bariloche" },
    { texto: "YouTube", href: "https://www.youtube.com/@cervezapatagonia1761" },
  ],
  marca: { nombre: "Cerveza Patagonia", wikidata: "https://www.wikidata.org/wiki/Q6409512" },
  rangoPrecios: "$$",
  cocina: ["Patagónica", "Cervecería", "Parrilla"],
};

export const avisos: Aviso[] = [
  // Ejemplo: { texto: "Hoy cerramos a las 18 por un evento privado.", publicado: true, desde: "2026-12-24", hasta: "2026-12-24" },
];

// ---------------------------------------------------------------------------
// Reservas (mientras Malta no esté en producción, links de cada sistema)
// ---------------------------------------------------------------------------

export const reservas = {
  mesa: { texto: "Mesa en el Salón", detalle: "Hasta 10 personas por mesa", href: "https://patagonia.wokiapp.com" },
  tour: {
    texto: "Tour cervecero",
    detalle: "Visita a la fábrica, maridaje o cata",
    href: "https://www.wokiapp.com/reservas/patagonia/experiencias",
  },
  actividad: {
    texto: "Actividad",
    detalle: "E-bike, navegación o día completo",
    href: "/actividades/",
  },
};

export const mensajesWhatsapp: Record<string, string> = {
  general: "Hola, quiero hacer una consulta sobre KM 24.7.",
  eventos: "Hola, quiero consultar por un evento privado en KM 24.7.",
  tour: "Hola, quiero consultar por el tour cervecero.",
  actividades: "Hola, quiero consultar por una actividad de 24.7 Aventura.",
  trabajo: "Hola, quiero consultar por las búsquedas de trabajo.",
};

// ---------------------------------------------------------------------------
// Páginas: título, descripción (140 a 160 caracteres) y H1
// ---------------------------------------------------------------------------

export const paginas: Record<string, Pagina> = {
  inicio: {
    ruta: "/",
    menu: "Inicio",
    titulo: "KM 24.7 Cervecería Patagonia · Circuito Chico, Bariloche",
    descripcion:
      "Parador de Cervecería Patagonia en el km 24,7 del Circuito Chico de Bariloche: restaurante, cervezas de la casa, tour cervecero, actividades y jardín botánico.",
    h1: "Cervecería, restaurante y aventura en el km 24,7 del Circuito Chico",
  },
  carta: {
    ruta: "/carta/",
    menu: "Carta",
    titulo: "Carta y precios",
    descripcion:
      "Carta de KM 24.7 Cervecería Patagonia en Bariloche, con precios y alérgenos: cervezas de la casa, entradas, principales, menú sin TACC, menú infantil y postres.",
    h1: "Carta",
  },
  tour: {
    ruta: "/tour-cervecero/",
    menu: "Tour cervecero",
    titulo: "Tour cervecero",
    descripcion:
      "Tour cervecero en la fábrica de Cervecería Patagonia del km 24,7, en Bariloche: visita guiada al proceso de elaboración, cata de cervezas y maridaje con comida.",
    h1: "Tour cervecero",
  },
  actividades: {
    ruta: "/actividades/",
    menu: "Actividades",
    titulo: "Actividades: e-bike y navegación",
    descripcion:
      "Actividades de 24.7 Aventura en el Circuito Chico de Bariloche: e-bike con guía, navegación por el Lago Moreno y un día completo con almuerzo y cerveza.",
    h1: "Actividades en el Circuito Chico",
  },
  eventos: {
    ruta: "/eventos/",
    menu: "Eventos",
    titulo: "Eventos privados y sociales",
    descripcion:
      "Eventos privados y sociales en KM 24.7 Cervecería Patagonia, en el Circuito Chico de Bariloche: propuestas a medida con gastronomía y cerveza de la casa.",
    h1: "Eventos privados y sociales",
  },
  jardin: {
    ruta: "/jardin-botanico/",
    menu: "Jardín Botánico",
    titulo: "Jardín Botánico de plantas nativas",
    descripcion:
      "Jardín Botánico de plantas nativas de KM 24.7, miembro de la Red Argentina de Jardines Botánicos: especies del bosque andinopatagónico y proyectos con CONICET.",
    h1: "Jardín Botánico de plantas nativas",
  },
  pasaporte: {
    ruta: "/pasaporte/",
    menu: "Pasaporte",
    titulo: "Pasaporte Patagonia: beneficios",
    descripcion:
      "Pasaporte Patagonia, la billetera virtual de KM 24.7: sumá puntos en cada visita, usá tu saldo en todos los puntos de venta y accedé a beneficios de residente.",
    h1: "Pasaporte Patagonia",
  },
  comoLlegar: {
    ruta: "/como-llegar/",
    menu: "Cómo llegar",
    titulo: "Cómo llegar",
    descripcion:
      "Cómo llegar a KM 24.7 Cervecería Patagonia: Av. Ezequiel Bustillo km 24,7, Circuito Chico, a unos 25 km del centro de San Carlos de Bariloche. Mapa y dirección.",
    h1: "Cómo llegar",
  },
  preguntas: {
    ruta: "/preguntas-frecuentes/",
    menu: "Preguntas frecuentes",
    titulo: "Preguntas frecuentes",
    descripcion:
      "Preguntas frecuentes sobre KM 24.7 Cervecería Patagonia en Bariloche: reservas, horarios, opciones sin TACC, chicos, actividades y cómo llegar al parador.",
    h1: "Preguntas frecuentes",
  },
  recorrido: {
    ruta: "/recorrido-virtual/",
    menu: "Recorrido virtual",
    titulo: "Recorrido virtual 3D",
    descripcion:
      "Recorrido virtual en 3D de KM 24.7 Cervecería Patagonia: el salón principal, la planta alta, la terraza, la fábrica y el jardín cervecero, antes de tu visita.",
    h1: "Recorrido virtual",
  },
  novedades: {
    ruta: "/novedades/",
    menu: "Novedades",
    titulo: "Novedades del parador y del Jardín",
    descripcion:
      "Novedades de KM 24.7 Cervecería Patagonia en Bariloche: lanzamientos de cerveza, cosechas y proyectos del Jardín Botánico, eventos y cambios en el parador.",
    h1: "Novedades",
  },
  trabajo: {
    ruta: "/trabajo/",
    menu: "Trabajá con nosotros",
    titulo: "Trabajá con nosotros",
    descripcion:
      "Trabajá en KM 24.7 Cervecería Patagonia, en el Circuito Chico de Bariloche. Buscamos personas para salón, cocina, cervecería y actividades. Escribinos.",
    h1: "Trabajá con nosotros",
  },
  tienda: {
    ruta: "/tienda/",
    menu: "Tienda",
    titulo: "Tienda: obsequios y merchandising",
    descripcion:
      "Obsequios y merchandising de KM 24.7 Cervecería Patagonia: tazas, cuadernos, llaveros y más, para llevarte un recuerdo del parador en el Circuito Chico.",
    h1: "Tienda del parador",
  },
};

// ---------------------------------------------------------------------------
// Portada
// ---------------------------------------------------------------------------

export const inicio: Inicio = {
  bajada:
    "Almorzá o cená con vista al lago, conocé cómo se hace la cerveza que tomás y salí a pedalear o a navegar desde el mismo lugar.",
  espacios: [
    {
      id: "salon",
      titulo: "Salón principal",
      texto:
        "Cocina regional con servicio a la mesa y las cervezas de la casa, tradicionales y especiales, tiradas en el momento. Mesas de hasta 10 personas, con reserva.",
      enlace: { texto: "Reservar mesa", href: "https://patagonia.wokiapp.com" },
      secundario: { texto: "Ver la carta", href: "/carta/" },
    },
    {
      id: "sin-reserva",
      titulo: "Sectores sin reserva",
      texto:
        "El Jardín Cervecero, la Góndola y el Mercado Patagonia se usan sin reserva: pedís en los puntos de venta y te quedás en las áreas al aire libre.",
      enlace: null,
      secundario: null,
      revisar: "los nombres y horarios de cada sector.",
    },
  ],
  destacados: [
    {
      titulo: "Tour cervecero",
      texto: "Recorré la fábrica del km 24,7 y conocé el proceso de elaboración, con cata o maridaje.",
      href: "/tour-cervecero/",
    },
    {
      titulo: "Actividades",
      texto: "E-bike por el Circuito Chico y navegación por el Lago Moreno, con guía y salida desde el parador.",
      href: "/actividades/",
    },
    {
      titulo: "Jardín Botánico",
      texto: "Plantas nativas del bosque andinopatagónico, en un jardín de la Red Argentina de Jardines Botánicos.",
      href: "/jardin-botanico/",
    },
    {
      titulo: "Eventos",
      texto: "Cumpleaños, reuniones de empresa y celebraciones con propuestas a medida.",
      href: "/eventos/",
    },
  ],
};

// ---------------------------------------------------------------------------
// Carta (Carta verano 2026). Es de KM 24.7, precios incluidos: desde la etapa 2
// la carga el local en el backoffice (a mano o leyendo un PDF o una foto).
// Alérgenos: lista oficial "Alérgenos - carta primavera" del local.
// ---------------------------------------------------------------------------

export const ALERGENOS = [
  "gluten",
  "huevo",
  "leche",
  "pescado",
  "crustáceos",
  "soja",
  "maní",
  "frutos secos",
  "sulfitos",
] as const;

export const cartaAviso =
  "Si tenés alergias o intolerancias, avisale al personal antes de pedir. Por las características de la cocina, todos los platos pueden tener trazas de los alérgenos que regula el Código Alimentario Argentino por contacto cruzado.";

export const carta: SeccionCarta[] = [
  {
    id: "cervezas",
    nombre: "Cervezas de la casa",
    intro: "Elaboradas en la cervecería del km 24,7, en Bariloche.",
    publicado: true,
    items: [
      {
        nombre: "Variedades especiales",
        detalle:
          "Ediciones limitadas que nacen de la exploración de nuestros cerveceros. Media pinta $10.000.",
        precio: "Pinta $12.000",
        alergenos: ["gluten"],
        publicado: true,
      },
      {
        nombre: "Lager del Sur",
        detalle:
          "Pilsen dorada, de espuma densa y amargor medio. Aroma fresco y floral por el lúpulo Gaucho, cultivado en la Patagonia.",
        precio: "Pinta $9.000",
        alergenos: ["gluten"],
        publicado: true,
      },
      {
        nombre: "Session IPA 24.7",
        detalle: "Muy tomable y refrescante, de amargor marcado por la combinación de lúpulos patagónicos.",
        precio: "Pinta $9.500",
        alergenos: ["gluten"],
        publicado: true,
      },
      {
        nombre: "Amber Lager",
        detalle: "Cuatro maltas le dan un sabor suave a caramelo y su color ámbar.",
        precio: "Pinta $9.000",
        alergenos: ["gluten"],
        publicado: true,
      },
      {
        nombre: "Vera IPA",
        detalle: "New England IPA: aroma intenso a lúpulo, bajo amargor, frutal y fácil de tomar.",
        precio: "Pinta $10.500",
        alergenos: ["gluten"],
        publicado: true,
      },
      {
        nombre: "IPA KM.0 sin alcohol",
        detalle:
          "Inspirada en las Session IPA americanas, con lúpulos de Estados Unidos y Australia: frutal y cítrica. Media pinta $6.000.",
        precio: "Pinta $8.000",
        alergenos: ["gluten"],
        publicado: true,
      },
      {
        nombre: "Degustación a la mesa",
        detalle: "Tres medias pintas de variedades especiales.",
        precio: "$27.500",
        alergenos: ["gluten"],
        publicado: true,
      },
      {
        nombre: "Cerveza sin TACC",
        detalle: "Michelob.",
        precio: "Lata $7.000",
        sinTacc: true,
        publicado: true,
      },
    ],
  },
  {
    id: "entradas",
    nombre: "Entradas",
    publicado: true,
    items: [
      { nombre: "Crocantes de pollo", detalle: "Bastones de pollo, salsa tártara, barbacoa y papas fritas.", precio: "$27.000", alergenos: ["huevo", "leche", "gluten", "sulfitos"], publicado: true },
      { nombre: "Tabla Lago Moreno", detalle: "Queso Lincoln, queso Pimentino, lomo ahumado, salame bastón, trucha curada, escabeche de ciervo, aceitunas y frutos secos. Mediana para 2 personas.", precio: "$40.000", alergenos: ["pescado", "leche", "soja", "gluten", "maní", "frutos secos", "sulfitos"], publicado: true },
      { nombre: "Tabla Lago Moreno grande", detalle: "La misma tabla, para 4 personas.", precio: "$75.000", alergenos: ["pescado", "leche", "soja", "gluten", "maní", "frutos secos", "sulfitos"], publicado: true },
      { nombre: "Hummus de remolacha", detalle: "Vegetales baby, ricota, mix de semillas, oliva patagónico y pan de masa madre.", precio: "$24.000", alergenos: ["leche", "gluten"], publicado: true },
      { nombre: "Papas Patagonia", detalle: "Alioli de ajos asados, panceta crocante y ciboulette.", precio: "$26.000", alergenos: ["leche", "huevo"], publicado: true },
      { nombre: "Trío de mandioca", detalle: "Mandioca, remolacha, espinaca, jamón y queso muzzarella.", precio: "$20.000", alergenos: ["leche", "huevo"], publicado: true },
      { nombre: "Empanadas", detalle: "Vacío braseado, cordero asado u hongos y queso. Precio por unidad.", precio: "$7.000", alergenos: ["leche", "gluten"], publicado: true },
    ],
  },
  {
    id: "ensaladas",
    nombre: "Ensaladas",
    publicado: true,
    items: [
      { nombre: "Trucha arcoíris curada 18 horas", detalle: "Arroz negro orgánico, mix de verdes, gajos de pomelo, encurtidos y lactonesa ácida.", precio: "$27.500", alergenos: ["pescado", "leche"], publicado: true },
      { nombre: "Ensalada de la huerta", detalle: "Mix de verdes, huevo mollet, tomates asados, semillas, mousse de palta y cheddar añejado. Con pollo, $3.500 más.", precio: "$22.500", alergenos: ["huevo", "leche"], publicado: true },
    ],
  },
  {
    id: "principales",
    nombre: "Principales",
    publicado: true,
    items: [
      { nombre: "Bondiola braseada en Amber Lager", detalle: "Chutney de peras y manzanas del Valle Medio y boniato crocante.", precio: "$45.000", alergenos: ["gluten", "leche"], publicado: true },
      { nombre: "Trucha a la plancha", detalle: "Hinojo, manzana verde, mix de verdes, nueces tostadas y vinagreta de IPA KM.0.", precio: "$58.000", alergenos: ["pescado", "frutos secos"], publicado: true },
      { nombre: "Bife con hueso de 500 g", detalle: "Papas y calabazas rotas, ajos asados y perejil fresco.", precio: "$50.000", alergenos: ["leche", "gluten"], publicado: true },
      { nombre: "Bife con hueso de 1 kg", detalle: "Para compartir, con las mismas guarniciones.", precio: "$80.000", alergenos: ["leche", "gluten"], publicado: true },
      { nombre: "Lingote de cordero 12 horas", detalle: "Papa rösti, cebolla asada y relish de durazno.", precio: "$48.000", alergenos: ["leche", "huevo", "gluten"], publicado: true },
      { nombre: "Milanesa 24.7", detalle: "Ternera, pasta de tomate, muzzarella, panceta crocante y papas fritas.", precio: "$60.000", alergenos: ["gluten", "huevo", "leche"], publicado: true },
      { nombre: "Milanesa Circuito Chico", detalle: "Ternera, salsa de queso, cebolla caramelizada en Scottish y papas fritas.", precio: "$65.000", alergenos: ["gluten", "huevo", "leche"], publicado: true },
      { nombre: "Risotto de calabaza asada", detalle: "Arroz orgánico, cabutia, parmesano y almendras.", precio: "$38.000", alergenos: ["leche", "frutos secos"], publicado: true },
      { nombre: "Pasta rellena", detalle: "Variedad del día con manteca de salvia.", precio: "$40.000", alergenos: ["gluten", "leche", "huevo"], publicado: true },
    ],
  },
  {
    id: "entre-panes",
    nombre: "Entre panes",
    intro: "Todas vienen con papas fritas.",
    publicado: true,
    items: [
      { nombre: "Hamburguesa Patagonia", detalle: "Doble medallón de cordero de 90 g, salsa de queso azul, mostaza antigua, mix de verdes y cebolla caramelizada.", precio: "$40.000", alergenos: ["gluten", "leche", "huevo"], publicado: true },
      { nombre: "Hamburguesa de ternera", detalle: "Doble medallón de 90 g, provolone, panceta crocante, cebolla crispy, mix de verdes y mayonesa ahumada.", precio: "$35.000", alergenos: ["gluten", "leche", "huevo"], publicado: true },
      { nombre: "Cheeseburger", detalle: "Doble medallón de ternera de 90 g, cheddar y barbacoa de rosa mosqueta.", precio: "$30.000", alergenos: ["gluten", "leche", "huevo"], publicado: true },
      { nombre: "Sándwich de trucha", detalle: "Ciabatta, trucha crujiente, chucrut de Lager del Sur, mix de verdes y salsa tártara.", precio: "$45.000", alergenos: ["pescado", "huevo", "leche", "gluten"], publicado: true },
    ],
  },
  {
    id: "sin-tacc",
    nombre: "Menú sin TACC",
    intro:
      "Las opciones sin gluten son productos de terceros certificados y se sirven en su envoltorio original cerrado. Consultá las variedades del día.",
    publicado: true,
    items: [
      { nombre: "Empanadas de carne sin TACC", detalle: "Tres unidades.", precio: "$28.000", alergenos: ["huevo", "leche"], sinTacc: true, publicado: true },
      { nombre: "Empanadas de verdura sin TACC", detalle: "Tres unidades.", precio: "$28.000", alergenos: ["huevo", "leche"], sinTacc: true, publicado: true },
    ],
  },
  {
    id: "infantil",
    nombre: "Menú infantil",
    publicado: true,
    items: [
      { nombre: "Mila del mini explorador", detalle: "Con papas fritas.", precio: "$30.000", alergenos: ["gluten", "huevo", "leche"], publicado: true },
      { nombre: "Pasta", detalle: "Con salsa mixta y queso rallado.", precio: "$27.000", alergenos: ["gluten", "huevo", "leche"], publicado: true },
    ],
  },
  {
    id: "postres",
    nombre: "Postres",
    publicado: true,
    items: [
      { nombre: "El flan", detalle: "Con dulce de leche y crema batida.", precio: "$25.000", alergenos: ["huevo", "leche"], publicado: true },
      { nombre: "Panqueque Patagonia", detalle: "Dulce de leche y helado de crema americana.", precio: "$25.000", alergenos: ["gluten", "leche", "huevo"], publicado: true },
      { nombre: "Lingote de chocolate", detalle: "Cremoso de chocolate semiamargo, crema inglesa lupulada, coulis de maqui y moras, y frutos secos.", precio: "$25.000", alergenos: ["leche", "huevo", "frutos secos", "maní"], publicado: true },
      { nombre: "Fresco y membrillo", detalle: "Queso raclette, dulce de membrillo Don Alfredo y miel Monte Austral, de Río Negro, con frutos secos garrapiñados.", precio: "$25.000", alergenos: ["leche", "frutos secos"], publicado: true },
      { nombre: "Brûlée de dulce de leche", detalle: "Con salsa de frutos rojos.", precio: "$25.000", alergenos: ["leche", "huevo"], publicado: true },
      { nombre: "Helado", detalle: "Dos bochas: crema americana o frambuesa.", precio: "$20.000", alergenos: ["leche", "huevo"], publicado: true },
    ],
  },
  {
    id: "bebidas",
    nombre: "Bebidas",
    publicado: true,
    items: [
      { nombre: "Bebidas sin alcohol", detalle: "Agua con o sin gas, 7UP, 7UP Free, Pepsi, Pepsi Black, Mirinda, Paso de los Toros (pomelo o tónica) y H2O (pomelo, manzana o limonada).", precio: "$8.000", publicado: true },
      { nombre: "Limonada o naranjada", precio: "$6.500", publicado: true },
      { nombre: "Tragos con Ginkgo", detalle: "Ginkgo con tónica (limón, pepino o frutos rojos) o Estepa Negroni (Ginkgo, vermouth rosso y Campari). Pedí sumarle tu botánico favorito.", precio: "$17.000", publicado: true },
      { nombre: "Tragos", detalle: "Fernet, vodka con jugo de naranja o Red Bull, Campari, Cynar, whisky y Jägermeister con Red Bull.", precio: "$18.500", publicado: true },
      { nombre: "Vinos Dante Robino", detalle: "Por copa o por botella. Consultá las variedades del día.", precio: "Copa $9.000 · Botella $38.000", publicado: true },
    ],
  },
  {
    id: "cafe",
    nombre: "Café",
    intro: "Chico de 200 cc o grande de 400 cc. Intensidad armoniosa, espresso o descafeinado.",
    publicado: true,
    items: [
      { nombre: "Americano", detalle: "Grande $7.500.", precio: "$6.000", alergenos: [], publicado: true },
      { nombre: "Espresso", precio: "$6.000", alergenos: [], publicado: true },
      { nombre: "Espresso doble", precio: "$7.000", alergenos: [], publicado: true },
      { nombre: "Cortado", detalle: "Grande $7.500.", precio: "$6.000", alergenos: ["leche"], publicado: true },
      { nombre: "Café con leche", detalle: "Grande $7.500.", precio: "$6.000", alergenos: ["leche"], publicado: true },
    ],
  },
];

// ---------------------------------------------------------------------------
// Tour cervecero
// ---------------------------------------------------------------------------

export const tour = {
  intro:
    "La cervecería está dentro del parador, en el km 24,7. En el tour recorrés la fábrica, conocés la historia de Cervecería Patagonia y el proceso de elaboración, y terminás probando lo que se hace ahí mismo.",
  formatos: [
    {
      id: "visita",
      nombre: "Visita a la fábrica",
      descripcion: "Recorrido guiado por la cervecería para conocer la historia y el proceso de elaboración.",
      incluye: "Media pinta de una variedad especial.",
      duracion: "45 minutos",
      precio: "$30.000 por persona",
      horarios: "Sujeto a disponibilidad horaria.",
      publicado: true,
    },
    {
      id: "cata",
      nombre: "Tour con cata",
      descripcion: "El recorrido por la fábrica, con una cata guiada de cuatro variedades de la casa.",
      incluye: "Cata de cuatro cervezas.",
      duracion: "1 hora",
      precio: "$45.000 por persona",
      horarios: "Todos los días a las 13:00, 16:00 y 19:00.",
      publicado: true,
    },
    {
      id: "maridaje",
      nombre: "Tour con maridaje",
      descripcion: "El recorrido por la fábrica, seguido de un almuerzo o una cena de tres pasos maridados con cervezas de la casa.",
      incluye: "Almuerzo o cena de tres pasos con cervezas.",
      duracion: "1 hora 30 minutos",
      precio: "$75.000 por persona",
      horarios: "Todos los días a las 20:00, con reserva.",
      publicado: true,
    },
  ] as FormatoTour[],
  idiomas: "Español e inglés" as string | null,
  cupo: "Hasta 15 personas por salida" as string | null,
};

// ---------------------------------------------------------------------------
// Actividades (24.7 Aventura). En la etapa 2 salen del protocolo (Kicket o Taakit).
// Fuente: catálogo de 24.7 Aventura, temporada 2026-27. A validar con 24/7.
// ---------------------------------------------------------------------------

export const actividadesComun = {
  prestador: "24.7 Aventura",
  temporada: "Del 15 de diciembre de 2026 al 30 de abril de 2027, todos los días.",
  encuentro:
    "Recepción de 24.7 Aventura, dentro del parador. Presentate 15 minutos antes de la salida.",
  cancelacion: "Cancelación gratis hasta 72 horas antes de la salida; después no hay devolución.",
  idiomas: "Español e inglés.",
  noIncluye: "Traslado hasta el parador, consumos extra y propinas.",
};

export const experiencias: Experiencia[] = [
  {
    id: "e-bike-full",
    nombre: "E-Bike Full Experience",
    resumen: "El Circuito Chico en bicicleta eléctrica, con guía, miradores y una cerveza al volver.",
    descripcion:
      "Salimos del parador en bicicletas eléctricas de montaña y recorremos Bahía López, el Punto Panorámico sobre el Nahuel Huapi, la Península Llao Llao y el Lago Escondido. La bici hace fácil cada subida, así que no hace falta estar entrenado. Al volver te espera una pinta de cerveza Patagonia, o una bebida sin alcohol, y una tabla para compartir frente a la vista.",
    categoria: "bici",
    destacada: true,
    duracion: "3 horas, de 10:00 a 13:00",
    duracionISO: "PT3H",
    horarios: ["10:00"],
    dias: "Todos los días",
    cupo: 22,
    precioAdulto: 95000,
    precioMenor: { precio: 75000, edades: "de 12 a 15 años, con un adulto" },
    infantes: "Edad mínima: 12 años.",
    incluye: ["Bicicleta eléctrica de montaña y casco", "Guía bilingüe", "Seguro de accidentes personales", "Agua", "Pinta de cerveza Patagonia o bebida sin alcohol y tabla para compartir al regreso"],
    noIncluye: ["Traslado hasta el parador", "Consumos extra", "Propinas"],
    llevar: "Ropa cómoda en capas, campera rompeviento, calzado cerrado, protector solar y anteojos de sol.",
    requisitos: "Saber andar en bicicleta. Altura mínima de 1,50 m y peso máximo de 110 kg. Menores de 18 con un adulto responsable. Alcohol solo para mayores de 18.",
    clima: "Con lluvia fuerte o viento extremo se suspende y se reprograma o se devuelve el 100 %.",
    linkCompra: null,
    publicado: true,
  },
  {
    id: "e-bike-express",
    nombre: "E-Bike Express",
    resumen: "Un paseo corto en bici eléctrica, con guía y paradas en los mejores miradores.",
    descripcion:
      "La versión corta, para probar la bici eléctrica sin dedicarle toda la mañana. Con guía, recorremos el tramo de Bahía López y el Punto Panorámico, con paradas para fotos. Ideal para combinar con un almuerzo o una cerveza en el parador.",
    categoria: "bici",
    destacada: false,
    duracion: "1 hora 30 minutos",
    duracionISO: "PT1H30M",
    horarios: ["14:30", "16:30"],
    dias: "Todos los días",
    cupo: 22,
    precioAdulto: 55000,
    precioMenor: { precio: 45000, edades: "de 12 a 15 años, con un adulto" },
    infantes: "Edad mínima: 12 años.",
    incluye: ["Bicicleta eléctrica de montaña y casco", "Guía bilingüe", "Seguro de accidentes personales", "Agua"],
    noIncluye: ["Traslado hasta el parador", "Comidas y bebidas", "Propinas"],
    llevar: "Ropa cómoda, campera rompeviento, calzado cerrado y protector solar.",
    requisitos: "Saber andar en bicicleta. Altura mínima de 1,50 m y peso máximo de 110 kg. Menores de 18 con un adulto responsable.",
    clima: "Con lluvia fuerte o viento extremo se suspende y se reprograma o se devuelve el 100 %.",
    linkCompra: null,
    publicado: true,
  },
  {
    id: "navegacion-full",
    nombre: "Navegación Full Experience",
    resumen: "El Lago Moreno de punta a punta, con parada en una playa escondida y cerveza al volver.",
    descripcion:
      "Salimos del muelle del parador en semirrígido y recorremos el Lago Moreno, con parada en una playa a la que solo se llega por agua para caminar y sacar fotos. El guía cuenta la historia de la zona y de sus primeros pobladores. Al volver, una pinta de cerveza Patagonia, o una bebida sin alcohol, con algo para picar frente al lago. La salida de las 18:00 es la del atardecer.",
    categoria: "navegacion",
    destacada: true,
    duracion: "1 hora 30 minutos",
    duracionISO: "PT1H30M",
    horarios: ["14:00", "16:00", "18:00"],
    dias: "Todos los días",
    cupo: 18,
    precioAdulto: 80000,
    precioMenor: { precio: 55000, edades: "de 4 a 11 años" },
    infantes: "De 0 a 3 años sin cargo, en brazos de un adulto (ocupan lugar).",
    incluye: ["Navegación en semirrígido", "Chaleco salvavidas", "Guía bilingüe", "Seguro", "Pinta de cerveza Patagonia o bebida sin alcohol y algo para picar al regreso"],
    noIncluye: ["Traslado hasta el parador", "Consumos extra", "Propinas"],
    llevar: "Campera rompeviento, gorro, protector solar, anteojos de sol y calzado que se pueda mojar.",
    requisitos: "Menores de 18 con un adulto responsable. Alcohol solo para mayores de 18. No se recomienda a embarazadas ni a personas con problemas de columna.",
    clima: "Si Prefectura no autoriza la navegación por viento, se reprograma o se devuelve el 100 %.",
    linkCompra: null,
    publicado: true,
  },
  {
    id: "navega-express",
    nombre: "Navega Express",
    resumen: "Una navegación corta por el Lago Moreno, con vista a los cerros y al Llao Llao.",
    descripcion:
      "Salimos del muelle del parador en semirrígido y navegamos el Lago Moreno con vista a los cerros López y Capilla y a la Península Llao Llao, mientras el guía cuenta la historia del lago. Una salida corta, para hacer antes o después de comer en el parador.",
    categoria: "navegacion",
    destacada: false,
    duracion: "50 minutos",
    duracionISO: "PT50M",
    horarios: ["13:30", "14:30", "15:30", "16:30", "17:30"],
    dias: "Todos los días",
    cupo: 18,
    precioAdulto: 45000,
    precioMenor: { precio: 32000, edades: "de 4 a 11 años" },
    infantes: "De 0 a 3 años sin cargo, en brazos de un adulto (ocupan lugar).",
    incluye: ["Navegación en semirrígido", "Chaleco salvavidas", "Guía bilingüe", "Seguro"],
    noIncluye: ["Traslado hasta el parador", "Comidas y bebidas", "Propinas"],
    llevar: "Campera rompeviento, gorro, protector solar y anteojos de sol.",
    requisitos: "Menores de 18 con un adulto responsable. No se recomienda a embarazadas ni a personas con problemas de columna.",
    clima: "Si Prefectura no autoriza la navegación por viento, se reprograma o se devuelve el 100 %.",
    linkCompra: null,
    publicado: true,
  },
  {
    id: "full-day",
    nombre: "Full Day Patagonia",
    resumen: "Un día entero: e-bike a la mañana, almuerzo, navegación a la tarde y cata de cervezas.",
    descripcion:
      "La experiencia más completa. A la mañana recorremos el Circuito Chico en bici eléctrica con guía, al mediodía almorzamos en el parador con vista al lago y a la tarde navegamos el Lago Moreno hasta rincones a los que solo se llega por agua. Cerramos con una degustación de cuatro cervezas Patagonia y la historia de cada estilo.",
    categoria: "combinada",
    destacada: false,
    duracion: "7 horas, de 10:00 a 17:00",
    duracionISO: "PT7H",
    horarios: ["10:00"],
    dias: "Todos los días",
    cupo: 18,
    precioAdulto: 230000,
    precioMenor: { precio: 185000, edades: "de 12 a 15 años, con un adulto" },
    infantes: "Edad mínima: 12 años.",
    incluye: ["Bicicleta eléctrica y casco", "Navegación con chaleco salvavidas", "Guía bilingüe todo el día", "Almuerzo con principal, bebida y postre", "Degustación de cuatro cervezas Patagonia (menores: bebidas sin alcohol)", "Seguro de accidentes personales"],
    noIncluye: ["Traslado hasta el parador", "Consumos extra", "Propinas"],
    llevar: "Ropa en capas, campera impermeable, calzado cerrado, protector solar, anteojos de sol y una muda de abrigo.",
    requisitos: "Saber andar en bicicleta. Altura mínima de 1,50 m y peso máximo de 110 kg. Menores de 18 con un adulto responsable. Alcohol solo para mayores de 18.",
    clima: "Si el clima no permite la bici o la navegación, se reemplaza por otra actividad del parador o se devuelve la parte proporcional.",
    linkCompra: null,
    publicado: true,
  },
];

// ---------------------------------------------------------------------------
// Eventos
// ---------------------------------------------------------------------------

export const eventos = {
  intro:
    "Armamos propuestas a medida para eventos privados y sociales en el parador: cumpleaños, reuniones de empresa, despedidas y celebraciones, con la cocina y la cerveza de la casa.",
  tipos: ["Cumpleaños y celebraciones", "Reuniones y eventos de empresa", "Grupos y contingentes"],
  capacidad: "Hasta 120 personas sentadas en el Salón principal y 250 de pie sumando el Jardín Cervecero." as string | null,
  incluye: "Espacio exclusivo, menú a elección, cervezas de la casa y una persona que coordina el evento." as string | null,
  pasos: [
    "Escribinos por WhatsApp con la fecha, la cantidad de personas y el tipo de evento.",
    "Te mandamos una propuesta con espacios, menú y opciones de cerveza.",
    "Confirmás y coordinamos los detalles con el equipo del parador.",
  ],
};

// ---------------------------------------------------------------------------
// Jardín Botánico
// ---------------------------------------------------------------------------

export const jardin = {
  credencial:
    "Desde septiembre de 2024, el Jardín Botánico de KM 24.7 es miembro activo de la Red Argentina de Jardines Botánicos, en la categoría Jardín Botánico.",
  mision:
    "Recrear el bosque andinopatagónico con plantas nativas para darlas a conocer: su valor cultural, medicinal, alimenticio y ornamental, y su papel en la biodiversidad de la zona.",
  video: "https://youtu.be/-kb1cuOsjQY",
  email: "jardinbotanico@patagoniabariloche.com",
  plantas: [
    { comun: "Tekel tekel", cientifico: "Libertia chilensis", descripcion: "Herbácea de hojas largas y finas, de hasta 70 cm, con flores blancas de tres pétalos." },
    { comun: "Chilko", cientifico: "Fuchsia magellanica", descripcion: "Arbusto que pierde las hojas en invierno, con flores fucsia y violetas que atraen a los picaflores. Sus bayas son comestibles." },
    { comun: "Buchú", cientifico: "Haplopappus glutinosus", descripcion: "Hierba que cubre el suelo y pide sol. Florece en amarillo y la visitan muchas mariposas." },
    { comun: "Leliantü o hierba del clavo", cientifico: "Geum magellanicum", descripcion: "Su nombre en mapudungun habla de una planta que mira al sol. La raíz huele a clavo de olor y da flores rojas, amarillas y anaranjadas de primavera a otoño." },
    { comun: "Armeria o flor de papel", cientifico: "Armeria maritima", descripcion: "Forma matas bajas en cojín y da flores rosadas agrupadas en cabezuelas redondas, secas al tacto como el papel.", revisar: true },
    { comun: "Topa topa", cientifico: "Calceolaria polyrhiza", descripcion: "Crece en lugares rocosos y soleados de la precordillera, de Neuquén a Santa Cruz, con flores amarillas en forma de bolsita.", revisar: true },
    { comun: "Core-core", cientifico: "Geranium magellanicum", descripcion: "Hierba perenne de hojas redondeadas y flores rosadas de cinco pétalos. Vive en bosques húmedos y soleados, de Neuquén a Tierra del Fuego." },
    { comun: "Corcolén", cientifico: "Azara lanceolata", descripcion: "Arbusto de los bosques húmedos de Neuquén, Río Negro y Chubut, con flores amarillas que huelen a vainilla." },
    { comun: "Amancay o lliwtu", cientifico: "Alstroemeria aurea", descripcion: "La flor más característica de los bosques de la zona. Se seca en invierno y rebrota en primavera." },
    { comun: "Natre", cientifico: "Solanum crispum", descripcion: "Arbusto de hasta 3 metros con flores azul violáceas, de la misma familia que la papa y el tomate." },
  ] as Planta[],
  proyectos: [
    {
      nombre: "Uñi o murta",
      texto: [
        "El único cultivo experimental de uñi en un micropaisaje productivo dentro de un jardín botánico del país. La primera cosecha fue en abril de 2024, con investigadores, maestros cerveceros, cocineros y el equipo del parador.",
        "El CONICET analizó su contenido de azúcares y en el parador se elaboraron un destilado y un chutney.",
      ],
      equipo: "Convenio con UNRN-IRNAD y CONICET: Dr. Javier Puntieri y Santiago Naón.",
    },
    {
      nombre: "Berro dulce nativo",
      texto: [
        "Cultivo experimental de Erythranthe lutea y Erythranthe glabrata, especies de valor ornamental y alimenticio que van de Neuquén a Tierra del Fuego y podrían estar en riesgo. Se cultivan en la orilla del estanque, imitando su hábitat.",
        "Las semillas se recolectaron en abril de 2023 cerca de Caviahue y Copahue, se sembraron en el verano de 2024 y en la primavera de ese año volvieron a crecer.",
      ],
    },
    {
      nombre: "Kelleñ, la frutilla nativa",
      texto: [
        "Segundo cultivo experimental en un micropaisaje productivo, con dos ensayos: plantas silvestres que crecen en el lugar y plantas recibidas en guarda.",
      ],
      equipo: "Supervisión: Dra. Carolina Quinteros y Melina Chamorro, de INIBIOMA-UNCOMA.",
    },
    {
      nombre: "El Camino de las Orquídeas",
      texto: [
        "Para conocer, conservar y difundir las orquídeas nativas del ejido de Bariloche junto con la comunidad. Son terrestres y perennes, dependen de hongos y polinizadores específicos, y las amenazan el movimiento de suelo, el pastoreo, el corte de césped y el pisoteo.",
        "Se lanzó el 23 de noviembre de 2024 con el encuentro \"Guardianes de las orquídeas\".",
      ],
      equipo: "Con la Dra. Adriana Rovere (INIBIOMA-UNCOMA), Patricia Martínez y el Dr. Javier Grosfeld (CCT Patagonia Norte-CONICET).",
    },
    {
      nombre: "Vi un Abejorro",
      texto: [
        "Monitoreo y conservación de abejorros del género Bombus, con foco en Bombus dahlbomii, el único abejorro nativo de la Patagonia, hoy en peligro. La comunidad puede sumar datos de cuándo, cuántos y dónde los ve.",
      ],
      equipo: "Estudiantes e investigadores de la Universidad Nacional del Comahue y CONICET. Más información en abejorros.ar.",
    },
  ] satisfies Proyecto[],
  vivero: "Vivero productivo: etapa 1, en construcción.",
};

// ---------------------------------------------------------------------------
// Pasaporte Patagonia
// ---------------------------------------------------------------------------

export const pasaporte = {
  enUnaLinea: "Sumá puntos y beneficios en cada visita, y pagá con tu saldo en todos los puntos de venta del parador.",
  billetera: "https://loyalty.hiopos.com/loyalty?data=%3D%3DwM9UGc5RFcwFmJy0DZJVGc5RFZyF2YmUTO5UzN9QWa",
  // Hoy el registro de residentes es una página de Bitrix24. En la etapa 2 va al CRM de 24/7.
  registro: "https://patagoniabariloche.com/pasaporte/registroresidentes/",
  funciones: [
    "Usar tu saldo en todos los puntos de venta del parador.",
    "Ver tus beneficios activos y los reintegros disponibles.",
    "Sumar puntos con pintas y productos seleccionados, y canjearlos por regalos o experiencias en la cervecería.",
  ],
  explorador: {
    texto: "Al crear tu pasaporte entrás como Explorador, la categoría inicial para todos los visitantes.",
    beneficios: [
      {
        titulo: "Menús especiales",
        texto: "Menús exclusivos para el programa en la Góndola y el Jardín Cervecero. Mostrá tu tarjeta digital y preguntá en caja cuál es el del día.",
        vigencia: "Todo el año",
        publicado: true,
      },
      {
        titulo: "Descuento en el Mercado Patagonia",
        texto: "En productos seleccionados del Mercado Patagonia, con compras de más de $20.000.",
        vigencia: "Invierno",
        revisar: "La web vieja dice 20 % en el título y 25 % en el texto, y suma una etiqueta \"40 % latas\". Confirmar el beneficio vigente.",
        publicado: true,
      },
    ] satisfies Beneficio[],
  },
  residente: {
    texto:
      "Para quienes viven en Bariloche o en la zona. Pedí la acreditación desde tu pasaporte y validá tu DNI.",
    beneficios: [
      { titulo: "10 % de reintegro", texto: "El 10 % de todas tus compras vuelve a tu billetera para tu próxima visita.", vigencia: "Todo el año", publicado: true },
      { titulo: "Acceso preferencial", texto: "Entrás al predio sin recarga mínima, mostrando tu DNI validado.", vigencia: "Todo el año", publicado: true },
      { titulo: "Menús especiales", texto: "Menús exclusivos en la Góndola y el Jardín Cervecero. Mostrá tu tarjeta digital en caja.", vigencia: "Todo el año", publicado: true },
      { titulo: "30 % en pintas", texto: "En todas las variedades, en el Salón Principal, el Jardín Cervecero y la Góndola.", vigencia: "Otoño", revisar: "Beneficio de otoño: confirmar si se publica en verano.", publicado: false },
    ] satisfies Beneficio[],
  },
  instagram: "Si abrís el enlace desde Instagram, mantenelo apretado y elegí abrirlo en el navegador.",
};

// ---------------------------------------------------------------------------
// Cómo llegar
// ---------------------------------------------------------------------------

export const comoLlegar = {
  intro:
    "El parador está sobre la Avenida Ezequiel Bustillo, en el kilómetro 24,7 del Circuito Chico, a unos 25 km del centro de San Carlos de Bariloche.",
  auto: "En auto, tomá la Avenida Bustillo hacia el oeste desde el centro y seguí hasta el km 24,7.",
  estacionamiento: "Estacionamiento propio y gratuito dentro del predio." as string | null,
  transporte: "Transporte Patagonia: combi de ida y vuelta entre la rotonda del km 18 (primera garita, Ruta 77) y la cervecería, de martes a domingo. Sale del km 18 cada hora de 17:30 a 22:30 y vuelve de 18:00 a 22:00. $3.000 por tramo, cupos limitados." as string | null,
  bici: "Si recorrés el Circuito Chico en bici, el parador es una parada natural del recorrido.",
};

// ---------------------------------------------------------------------------
// Preguntas frecuentes (solo las que tienen respuesta entran en los datos estructurados)
// ---------------------------------------------------------------------------

export const preguntas: Pregunta[] = [
  {
    pregunta: "¿Hay que reservar?",
    respuesta:
      "Para comer en el Salón principal conviene reservar: las mesas son de hasta 10 personas. El Jardín Cervecero, la Góndola y el Mercado Patagonia se usan sin reserva.",
    publicado: true,
  },
  {
    pregunta: "¿Dónde queda KM 24.7?",
    respuesta:
      "En la Avenida Ezequiel Bustillo, km 24,7, sobre el Circuito Chico de San Carlos de Bariloche, Río Negro, a unos 25 km del centro.",
    publicado: true,
  },
  { pregunta: "¿Qué horarios tienen?", respuesta: "En verano (del 15 de diciembre al 31 de marzo) abrimos todos los días de 12:00 a 23:30. El resto del año, de 12:00 a 22:00, y los viernes y sábados hasta las 23:30.", publicado: true },
  {
    pregunta: "¿Tienen opciones sin TACC?",
    respuesta:
      "Sí. Hay un menú sin TACC con productos de terceros certificados que se sirven en su envoltorio original, y cerveza sin TACC (Michelob).",
    publicado: true,
  },
  {
    pregunta: "¿Tienen opciones vegetarianas?",
    respuesta:
      "Sí, por ejemplo el hummus de remolacha, el risotto de calabaza asada, la ensalada de la huerta y las empanadas de hongos y queso.",
    publicado: true,
  },
  {
    pregunta: "¿Se puede ir con chicos?",
    respuesta:
      "Sí. Hay menú infantil y la navegación admite chicos desde bebés, en brazos de un adulto. Las actividades en bici son desde los 12 años.",
    publicado: true,
  },
  { pregunta: "¿Se puede ir con mascotas?", respuesta: "Sí, en los sectores al aire libre y con correa. En el Salón principal solo pueden entrar perros de asistencia.", publicado: true },
  { pregunta: "¿Hay estacionamiento?", respuesta: "Sí, el parador tiene estacionamiento propio y gratuito dentro del predio.", publicado: true },
  {
    pregunta: "¿Cuánto cuesta el tour cervecero?",
    respuesta: "La visita a la fábrica cuesta $30.000 por persona e incluye media pinta de una variedad especial, sujeta a disponibilidad horaria.",
    publicado: true,
  },
  {
    pregunta: "¿Qué actividades hay?",
    respuesta:
      "E-bike por el Circuito Chico (desde $55.000 por persona), navegación por el Lago Moreno (desde $45.000) y un día completo con bici, almuerzo, navegación y cata (desde $230.000), todos los días de diciembre a abril.",
    publicado: true,
  },
  {
    pregunta: "¿Hacen eventos privados?",
    respuesta: "Sí. Armamos propuestas a medida para cumpleaños, empresas y grupos. Escribinos por WhatsApp con la fecha y la cantidad de personas.",
    publicado: true,
  },
];

// ---------------------------------------------------------------------------
// Recorrido virtual
// ---------------------------------------------------------------------------

export const recorrido = {
  texto:
    "Un modelo en 3D del parador para recorrerlo antes de venir: el salón principal, la planta alta, la terraza, la fábrica y el jardín cervecero. Hacé clic en el modelo y movete como si estuvieras ahí.",
  matterport: "https://my.matterport.com/show/?m=CzyisDKtfXX",
};

// ---------------------------------------------------------------------------
// Trabajo
// ---------------------------------------------------------------------------

export const trabajo = {
  intro:
    "Si te gusta la gastronomía, la cerveza o la montaña, y querés trabajar en el Circuito Chico, escribinos. Mandanos tu CV y contanos en qué área te gustaría estar.",
  areas: ["Salón y atención al público", "Cocina", "Cervecería y barra", "Actividades y guías"],
  // Hoy el botón "Postulate acá" no lleva a ningún lado. En la etapa 2 va al CRM de 24/7.
  email: "rrhh@patagoniabariloche.com",
  busquedasAbiertas: [] as { puesto: string; detalle: string }[],
};

// ---------------------------------------------------------------------------
// Redirecciones 301 de la web vieja (se activan cuando el dominio apunte acá)
// ---------------------------------------------------------------------------

export const redirecciones: { desde: string; hacia: string }[] = [
  { desde: "/merchandising/", hacia: "/tienda/" },
  { desde: "/pasaporte/info/", hacia: "/pasaporte/" },
  { desde: "/pasaporte/PASAPORTE_kupt/", hacia: "/pasaporte/" },
  { desde: "/pasaporte/beneficiosRESIDENTES/", hacia: "/pasaporte/" },
  // /pasaporte/registroresidentes/ queda afuera a propósito: es el formulario de alta
  // de residentes. Antes del lanzamiento tiene que existir el formulario nuevo (etapa 2).
  { desde: "/jardinbotanico/precisionfarming/", hacia: "/jardin-botanico/" },
  { desde: "/jardinbotanico/proyectos/", hacia: "/jardin-botanico/" },
  { desde: "/jardinbotanico/evolucion/", hacia: "/jardin-botanico/" },
  { desde: "/jardinbotanico/novedades/", hacia: "/jardin-botanico/" },
  { desde: "/recorridovirtual/", hacia: "/recorrido-virtual/" },
];

// ---------------------------------------------------------------------------
// Novedades (notas). En la etapa 2 se crean, editan y apagan desde el backoffice.
// Las tres primeras salen de las páginas del Jardín de la web vieja.
// ---------------------------------------------------------------------------

export const notas: Nota[] = [
  {
    slug: "red-argentina-de-jardines-botanicos",
    categoria: "jardin",
    fecha: "2024-09",
    fechaTexto: "Septiembre de 2024",
    titulo: "Nuestro jardín ya es parte de la Red Argentina de Jardines Botánicos",
    descripcion:
      "El Jardín Botánico de plantas nativas de KM 24.7, en el Circuito Chico de Bariloche, es miembro activo de la Red Argentina de Jardines Botánicos desde 2024.",
    resumen: "Desde septiembre de 2024 somos miembro activo de la Red, en la categoría Jardín Botánico.",
    bloques: [
      {
        parrafos: [
          "Desde septiembre de 2024, el Jardín Botánico de KM 24.7 es miembro activo de la Red Argentina de Jardines Botánicos, en la categoría Jardín Botánico.",
          "El jardín recrea el bosque andinopatagónico con plantas nativas para darlas a conocer: su valor cultural, medicinal, alimenticio y ornamental, y su papel en la biodiversidad de la zona.",
        ],
        boton: { texto: "Conocé el Jardín", href: "/jardin-botanico/" },
      },
    ],
    publicado: true,
  },
  {
    slug: "primera-cosecha-de-uni",
    categoria: "jardin",
    fecha: "2024-04",
    fechaTexto: "Abril de 2024",
    titulo: "Primera cosecha experimental de uñi en el Jardín Botánico",
    descripcion:
      "Primera cosecha del único cultivo experimental de uñi o murta en un jardín botánico del país, en KM 24.7, con investigadores de UNRN-IRNAD y CONICET.",
    resumen: "El único cultivo experimental de uñi en un jardín botánico del país dio su primera cosecha.",
    bloques: [
      {
        parrafos: [
          "En abril de 2024 hicimos la primera cosecha del cultivo experimental de uñi, o murta, el único en un micropaisaje productivo dentro de un jardín botánico del país. Participaron investigadores, maestros cerveceros, cocineros y el equipo del parador.",
          "El CONICET analizó el contenido de azúcares de los frutos y en el parador se elaboraron un destilado y un chutney.",
          "El proyecto es parte de un convenio con UNRN-IRNAD y CONICET, con el Dr. Javier Puntieri y Santiago Naón.",
        ],
        boton: { texto: "Ver todos los proyectos del Jardín", href: "/jardin-botanico/" },
      },
    ],
    publicado: true,
  },
  {
    slug: "el-camino-de-las-orquideas",
    categoria: "jardin",
    fecha: "2024-11-23",
    fechaTexto: "23 de noviembre de 2024",
    titulo: "Lanzamos El Camino de las Orquídeas",
    descripcion:
      "El Camino de las Orquídeas, proyecto del Jardín Botánico de KM 24.7 para conocer, conservar y difundir las orquídeas nativas de Bariloche con la comunidad.",
    resumen: "Un proyecto para conocer y cuidar las orquídeas nativas de Bariloche, junto con la comunidad.",
    bloques: [
      {
        parrafos: [
          "El 23 de noviembre de 2024 lanzamos El Camino de las Orquídeas con el encuentro \"Guardianes de las orquídeas\".",
          "El proyecto busca conocer, conservar y difundir las orquídeas nativas del ejido de Bariloche junto con la comunidad. Son terrestres y perennes, dependen de hongos y polinizadores específicos, y las amenazan el movimiento de suelo, el pastoreo, el corte de césped y el pisoteo.",
          "Trabajamos con la Dra. Adriana Rovere (INIBIOMA-UNCOMA), Patricia Martínez y el Dr. Javier Grosfeld (CCT Patagonia Norte-CONICET).",
        ],
      },
    ],
    publicado: true,
  },
];

// ---------------------------------------------------------------------------
// Páginas propias (las crea 24/7 desde una plantilla fija).
// Reglas: la dirección queda fija al publicar; hasta 2 van al menú; las promociones
// llevan fecha de fin y se apagan solas. Ver `npm run check`.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Tienda (la página "Merchandising" de Bitrix24 quedó a medio hacer: de ahí salen la taza,
// el cuaderno y el llavero). Precios y el resto de los productos son PROVISORIOS
// (decisión de Carlos, 14-dic: se completan ahora y Heber los corrige).
// ---------------------------------------------------------------------------

export const tienda: Tienda = {
  intro:
    "Llevate un recuerdo del km 24,7. Los productos se compran en el Mercado Patagonia, dentro del parador.",
  aviso: "Stock y precios pueden variar. Consultá en el Mercado Patagonia.",
  productos: [
    { nombre: "Taza enlozada Ida Estelar", categoria: "Tazas", detalle: "Taza enlozada con la ilustración de la Ida Estelar.", precio: "$18.000", publicado: true },
    { nombre: "Cuaderno Patagonia", categoria: "Papelería", detalle: "Cuaderno liso A5 con tapa del Fitz Roy, de Monoblock.", precio: "$22.000", publicado: true },
    { nombre: "Llavero Patagonia", categoria: "Llaveros", detalle: "Llavero largo con el logo de Patagonia.", precio: "$6.500", publicado: true },
    { nombre: "Vaso pinta KM 24.7", categoria: "Vasos", detalle: "Vaso pinta de vidrio con el logo del parador.", precio: "$12.000", publicado: true },
    { nombre: "Gorra Patagonia", categoria: "Indumentaria", detalle: "Gorra trucker con el logo bordado.", precio: "$28.000", publicado: true },
    { nombre: "Remera KM 24.7", categoria: "Indumentaria", detalle: "Remera de algodón con la ilustración del Circuito Chico.", precio: "$32.000", publicado: true },
  ],
};

export const MAXIMO_PESTANAS_PROPIAS = 2;

/** Direcciones que usa el sitio: una página propia no puede usarlas. */
export const SLUGS_RESERVADOS = [
  "carta", "tour-cervecero", "actividades", "eventos", "jardin-botanico", "pasaporte",
  "como-llegar", "preguntas-frecuentes", "recorrido-virtual", "trabajo", "novedades", "tienda", "merchandising", "fotos", "qr",
  "api", "admin", "backoffice", "reservar", "sitemap.xml", "robots.txt",
];

export const paginasPropias: PaginaPropia[] = [
  {
    // Ejemplo para mostrarle a 24/7 cómo se ve una promoción. Nunca se publica.
    slug: "ejemplo-promocion",
    tipo: "promocion",
    enMenu: true,
    menu: "Promoción",
    titulo: "Ejemplo de página de promoción",
    descripcion:
      "Ejemplo de página de promoción de KM 24.7 Cervecería Patagonia en Bariloche: así se ve una página que crea el equipo del parador, con fecha de fin y botones.",
    h1: "Así se ve una página de promoción",
    bajada:
      "Este es un ejemplo de la plantilla. El equipo del parador escribe el título, los textos y elige las fotos y el botón; el diseño, el menú y los datos para Google los pone el sitio.",
    bloques: [
      {
        titulo: "Un bloque con texto y botón",
        parrafos: [
          "Cada bloque tiene un título opcional, uno o más párrafos, una foto con su texto alternativo y un botón.",
          "La página lleva una fecha de fin: ese día se apaga sola y deja de aparecer en el menú y en el buscador.",
        ],
        boton: { texto: "Ver la carta", href: "/carta/" },
      },
      {
        titulo: "Otro bloque",
        parrafos: ["Se pueden sumar los bloques que hagan falta, siempre con la misma plantilla."],
      },
    ],
    ejemplo: true,
    publicado: false,
  },
];
