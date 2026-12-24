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
// - 24-dic-2026: planilla "Malta KM 24.7 - base de conocimiento para revisar", corregida por
//   Heber y su equipo. Manda sobre todo lo anterior: horarios, dirección, actividades, visitas,
//   carta de verano 2027, eventos, pasaporte. Lo que ellos no confirmaron queda en null o apagado.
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
    calle: "Ruta Provincial 77, km 24,7, Circuito Chico",
    localidad: "San Carlos de Bariloche",
    region: "Río Negro",
    codigoPostal: "8409",
    pais: "AR",
  },
  // Coordenadas de OpenStreetMap (nodo 4280299221). A confirmar.
  geo: { lat: -41.0701793, lng: -71.5381289, confirmado: false },
  telefono: null, // Heber: no se publica un teléfono general, contesta Malta
  // Es el WhatsApp de Eventos: el sitio lo muestra solo como contacto de eventos.
  whatsapp: { numero: "5492944687582", confirmado: false },
  email: null, // sin mail general; cada área tiene el suyo
  // Horarios del Salón, confirmados por Heber. La cocina cierra antes: está en preguntas frecuentes.
  horarios: [
    { nombre: "Verano", desde: "12-01", hasta: "04-30", dias: [0, 1, 2, 3, 4, 5, 6].map((dia) => ({ dia, abre: "12:00", cierra: "24:00" })) },
    { nombre: "Mayo y junio", desde: "05-01", hasta: "06-30", dias: [0, 1, 2, 3, 4, 5, 6].map((dia) => ({ dia, abre: "12:00", cierra: "22:00" })) },
    { nombre: "Invierno", desde: "07-01", hasta: "09-30", dias: [0, 1, 2, 3, 4, 5, 6].map((dia) => ({ dia, abre: "12:00", cierra: "24:00" })) },
    { nombre: "Octubre y noviembre", desde: "10-01", hasta: "11-30", dias: [0, 1, 2, 3, 4, 5, 6].map((dia) => ({ dia, abre: "12:00", cierra: "22:00" })) },
  ],
  excepciones: [
    { fecha: "2026-12-24", texto: "Cierre especial a las 19:00" },
    { fecha: "2026-12-31", texto: "Cierre especial a las 19:00" },
  ],
  redes: [
    { texto: "Instagram", href: "https://www.instagram.com/patagonia.bariloche" },
    { texto: "YouTube", href: "https://www.youtube.com/@cervezapatagonia1761" },
  ],
  marca: { nombre: "Cerveza Patagonia", wikidata: "https://www.wikidata.org/wiki/Q6409512" },
  rangoPrecios: "$$",
  cocina: ["Patagónica", "Cervecería", "Parrilla"],
};

export const avisos: Aviso[] = [
  { texto: "El 24 y el 31 de diciembre cerramos a las 19:00.", publicado: true, desde: "2026-12-24", hasta: "2026-12-31" },
  // Ejemplo: { texto: "Hoy cerramos a las 18 por un evento privado.", publicado: true, desde: "2026-12-24", hasta: "2026-12-24" },
];

// ---------------------------------------------------------------------------
// Reservas (mientras Malta no esté en producción, links de cada sistema)
// ---------------------------------------------------------------------------

export const reservas = {
  mesa: { texto: "Una mesa", detalle: "En el Salón principal", href: "/restaurante/" },
  tour: {
    texto: "Centro de Innovación",
    detalle: "Visitas a la fábrica, cata y maridaje",
    href: "/tour-cervecero/",
  },
  actividad: {
    texto: "24.7 Aventura",
    detalle: "E-bike, navegación, palestra o día completo",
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
    h1: "¿Cómo querés vivir Patagonia?",
  },
  carta: {
    ruta: "/carta/",
    menu: "Carta",
    titulo: "Carta y precios",
    descripcion:
      "Carta de verano de KM 24.7 Cervecería Patagonia en Bariloche, con precios: cervezas de la casa, entradas, principales, sin gluten, menú infantil y postres.",
    h1: "Carta",
  },
  tour: {
    ruta: "/tour-cervecero/",
    menu: "Centro de Innovación",
    titulo: "Tour cervecero: visitas y catas",
    descripcion:
      "Tour cervecero en la fábrica de Cervecería Patagonia del km 24,7, en Bariloche: visita guiada al proceso de elaboración, cata de cervezas y maridaje con comida.",
    h1: "Conocé el Centro de Innovación",
  },
  actividades: {
    ruta: "/actividades/",
    menu: "Actividades",
    titulo: "24.7 Aventura: e-bike y navegación",
    descripcion:
      "Actividades de 24.7 Aventura en el Circuito Chico de Bariloche: e-bike con guía, navegación por el Lago Moreno, palestra de escalada y días combinados.",
    h1: "Viví la aventura",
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
      "Cómo llegar a KM 24.7 Cervecería Patagonia: Ruta Provincial 77, km 24,7, Circuito Chico, San Carlos de Bariloche. Mapa, colectivos y estacionamiento.",
    h1: "Cómo llegar",
  },
  preguntas: {
    ruta: "/preguntas-frecuentes/",
    menu: "Preguntas frecuentes",
    titulo: "Preguntas frecuentes",
    descripcion:
      "Preguntas frecuentes sobre KM 24.7 Cervecería Patagonia en Bariloche: reservas, horarios, opciones sin gluten, chicos, actividades y cómo llegar al parador.",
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
      "Trabajá en KM 24.7 Cervecería Patagonia, en el Circuito Chico de Bariloche. Buscamos personas para salón, cocina, cervecería y actividades. Postulate acá.",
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

// La portada que pidió 24/7 (24-dic): cuatro entradas, la franja de grupos y eventos, y abajo
// ubicación, horarios y contacto. "espacios" son las cuatro entradas; "destacados", la franja.
export const inicio: Inicio = {
  bajada: "Una experiencia para cada plan, con o sin reserva.",
  espacios: [
    {
      id: "mesa",
      titulo: "Reservá una mesa",
      texto: "Elegí fecha y horario, y confirmá tu lugar en el Salón principal.",
      enlace: { texto: "Ver disponibilidad", href: "/restaurante/" },
    },
    {
      id: "fabrica",
      titulo: "Conocé el Centro de Innovación",
      texto: "Visita corta, cata con tapeo, maridaje de tres pasos y Full Day.",
      enlace: { texto: "Explorar visitas", href: "/tour-cervecero/" },
    },
    {
      id: "aventura",
      titulo: "Viví la aventura",
      texto: "E-bikes, navegación, palestra y programas combinados como el Full Day.",
      enlace: { texto: "Ver experiencias", href: "/actividades/" },
    },
    {
      id: "sin-reserva",
      titulo: "Vení sin reserva",
      texto: "Comida para llevar, carpa cubierta y espacios al aire libre. Disfrutá el predio a tu ritmo.",
      enlace: { texto: "Planificá tu visita", href: "/sin-reserva/" },
    },
  ],
  destacados: [{ titulo: "¿Venís en grupo o querés organizar un evento?", texto: "Consultanos", href: "/eventos/" }],
};

// ---------------------------------------------------------------------------
// Carta (Carta verano 2027). Es de KM 24.7, precios incluidos: desde la etapa 2
// la carga el local en el backoffice (a mano o leyendo un PDF o una foto).
// Alérgenos: la lista oficial que había era de la carta de primavera, con otras recetas. Hasta que
// 24/7 mande la de esta carta no se publica ninguno (el filtro se esconde solo).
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
    intro: "Tradicionales y creaciones del Centro de Innovación del km 24,7. Media pinta $10.000.",
    publicado: true,
    items: [
      {
        nombre: "Variedades especiales",
        detalle:
          "Ediciones limitadas elaboradas en el km 24,7. Van rotando: preguntá cuáles hay hoy.",
        precio: "Pinta $12.000",
        publicado: true,
      },
      {
        nombre: "Lager del Sur",
        detalle:
          "Pilsen dorada, de espuma densa y amargor medio. Aroma fresco y floral por el lúpulo Gaucho, cultivado en la Patagonia.",
        precio: "Pinta $12.000",
        publicado: true,
      },
      {
        nombre: "Session IPA 24.7",
        detalle: "Muy tomable y refrescante, de amargor marcado por la combinación de lúpulos patagónicos.",
        precio: "Pinta $12.000",
        publicado: true,
      },
      {
        nombre: "Amber Lager",
        detalle: "Cuatro maltas le dan un sabor suave a caramelo y su color ámbar.",
        precio: "Pinta $12.000",
        publicado: true,
      },
      {
        nombre: "Vera IPA",
        detalle: "New England IPA: aroma intenso a lúpulo, bajo amargor, frutal y fácil de tomar.",
        precio: "Pinta $12.000",
        publicado: true,
      },
      {
        nombre: "IPA KM.0 sin alcohol",
        detalle:
          "Inspirada en las Session IPA americanas, con lúpulos de Estados Unidos y Australia: frutal y cítrica. Media pinta $6.000.",
        precio: "Pinta $8.000",
        publicado: true,
      },
      {
        nombre: "Degustación a la mesa",
        detalle: "Tres medias pintas de variedades especiales.",
        precio: "$27.500",
        publicado: true,
      },
      {
        nombre: "Michelob sin TACC",
        detalle: "En lata, cuando haya.",
        precio: "$10.000",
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
      { nombre: "Crocantes de pollo", detalle: "Bastones de pollo, salsa tártara, barbacoa y papas fritas.", precio: "$27.000", publicado: true },
      { nombre: "Tabla Lago Moreno", detalle: "Queso Lincoln, queso Pimentino, lomo ahumado, salame bastón, trucha curada, escabeche de ciervo, aceitunas y frutos secos. Mediana para 2 personas.", precio: "$40.000", publicado: true },
      { nombre: "Tabla Lago Moreno grande", detalle: "La misma tabla, para 4 personas.", precio: "$75.000", publicado: true },
      { nombre: "Hummus de remolacha", detalle: "Vegetales baby asados, ricota, semillas, oliva rionegrino y pan de masa madre. Vegetariano.", precio: "$24.000", publicado: true },
      { nombre: "Papas Patagonia", detalle: "Alioli de ajos asados, panceta crocante y ciboulette.", precio: "$26.000", publicado: true },
      { nombre: "Buñuelos y langostinos", detalle: "Buñuelos de acelga, langostinos al ajillo y labneh.", precio: "$28.000", publicado: true },
      { nombre: "Empanadas", detalle: "Vacío braseado, cordero asado u hongos y queso (vegetariana). Precio por unidad.", precio: "$7.000", publicado: true },
    ],
  },
  {
    id: "ensaladas",
    nombre: "Ensaladas",
    publicado: true,
    items: [
      { nombre: "Trucha arcoíris curada 18 horas", detalle: "Arroz negro orgánico, mix de verdes, gajos de pomelo, encurtidos y lactonesa ácida.", precio: "$27.500", publicado: true },
      { nombre: "Ensalada de la huerta", detalle: "Mix de verdes, huevo mollet, tomates asados, semillas, mousse de palta y cheddar añejado. Vegetariana. Con pollo, $3.500 más.", precio: "$22.500", publicado: true },
    ],
  },
  {
    id: "principales",
    nombre: "Principales",
    publicado: true,
    items: [
      { nombre: "Bondiola braseada en Amber Lager", detalle: "Chutney de peras y manzanas del Valle Medio, boniato crocante, miel y merkén.", precio: "$45.000", publicado: true },
      { nombre: "Trucha a la plancha", detalle: "Hinojo, manzana verde, mix de verdes, nueces tostadas y vinagreta de IPA KM.0.", precio: "$58.000", publicado: true },
      { nombre: "Bife con hueso de 500 g", detalle: "Papas rejilla, calabazas rotas y manteca especiada.", precio: "$40.000", publicado: true },
      { nombre: "Bife con hueso de 1 kg", detalle: "Para compartir, con las mismas guarniciones.", precio: "$80.000", publicado: true },
      { nombre: "Cordero braseado", detalle: "Papa aplastada, manteca de romero, puré de coliflor y morrón asado.", precio: "$48.000", publicado: true },
      { nombre: "Milanesa 24.7", detalle: "Ternera, pasta de tomate, muzzarella, panceta crocante y papas fritas.", precio: "$60.000", publicado: true },
      { nombre: "Milanesa Circuito Chico", detalle: "Ternera, salsa de queso, cebolla caramelizada en Scottish y papas fritas.", precio: "$65.000", publicado: true },
      { nombre: "Risotto de calabaza asada", detalle: "Arroz orgánico, cabutia, parmesano y almendras tostadas. Vegetariano.", precio: "$38.000", publicado: true },
      { nombre: "Pasta rellena", detalle: "Variedad del día con crema de hongos.", precio: "$40.000", publicado: true },
    ],
  },
  {
    id: "entre-panes",
    nombre: "Entre panes",
    intro: "Todas vienen con papas fritas.",
    publicado: true,
    items: [
      { nombre: "Hamburguesa Patagonia", detalle: "Doble medallón de cordero de 90 g, salsa de queso azul, mostaza antigua, mix de verdes y cebolla caramelizada.", precio: "$40.000", publicado: true },
      { nombre: "Hamburguesa de ternera", detalle: "Doble medallón de 90 g, provolone, panceta crocante, cebolla crispy, mix de verdes y mayonesa ahumada.", precio: "$35.000", publicado: true },
      { nombre: "Cheeseburger", detalle: "Doble medallón de ternera de 90 g, cheddar y barbacoa de rosa mosqueta.", precio: "$30.000", publicado: true },
      { nombre: "Sándwich de trucha", detalle: "Ciabatta, trucha crujiente, chucrut de Lager del Sur, mix de verdes y salsa tártara.", precio: "$45.000", publicado: true },
    ],
  },
  {
    id: "sin-tacc",
    nombre: "Menú sin TACC",
    intro:
      "Las opciones sin gluten son productos de terceros certificados y se sirven en su envoltorio original cerrado. Consultá las variedades del día.",
    publicado: true,
    items: [
      { nombre: "Empanadas de carne sin TACC", detalle: "Tres unidades.", precio: "$28.000", sinTacc: true, publicado: true },
      { nombre: "Empanadas de verdura sin TACC", detalle: "Tres unidades.", precio: "$28.000", sinTacc: true, publicado: true },
    ],
  },
  {
    id: "infantil",
    nombre: "Menú infantil",
    publicado: true,
    items: [
      { nombre: "Mila del mini explorador", detalle: "Con papas fritas.", precio: "$30.000", publicado: true },
      { nombre: "Pasta", detalle: "Salsa mixta y queso rallado. Vegetariana.", precio: "$27.000", publicado: true },
    ],
  },
  {
    id: "postres",
    nombre: "Postres",
    publicado: true,
    items: [
      { nombre: "El flan", detalle: "Con dulce de leche y crema batida.", precio: "$25.000", publicado: true },
      { nombre: "Panqueque Patagonia", detalle: "Dulce de leche y helado de crema americana.", precio: "$25.000", publicado: true },
      { nombre: "Lingote de chocolate", detalle: "Crema inglesa lupulada, coulis de maqui y moras, y frutos secos.", precio: "$25.000", publicado: true },
      { nombre: "Cheesecake de membrillo", detalle: "Queso raclette, membrillo, sauco, miel y frutos secos garrapiñados.", precio: "$25.000", publicado: true },
      { nombre: "Brûlée de dulce de leche", detalle: "Con salsa de frutos rojos.", precio: "$25.000", publicado: true },
      { nombre: "Helado", detalle: "Dos bochas: crema americana o frambuesa.", precio: "$20.000", publicado: true },
    ],
  },
  {
    id: "bebidas",
    nombre: "Bebidas",
    publicado: true,
    items: [
      { nombre: "Aguas y gaseosas", detalle: "Agua, 7UP, Pepsi, Mirinda, Paso de los Toros y H2O.", precio: "$8.000", publicado: true },
      { nombre: "Limonada o naranjada", precio: "$14.000", publicado: true },
      { nombre: "Tragos con gin", detalle: "Gin con tónica o Estepa Negroni.", precio: "$18.500", publicado: true },
      { nombre: "Tragos", detalle: "Fernet, vodka con jugo de naranja o Red Bull, Campari, Cynar o whisky.", precio: "$18.500", publicado: true },
      { nombre: "Jägermeister con Red Bull", precio: "$30.000", publicado: true },
      { nombre: "Vinos", detalle: "Consultá las variedades del día.", precio: null, publicado: true },
    ],
  },
  {
    id: "cafe",
    nombre: "Café",
    intro: "Chico de 200 cc o grande de 400 cc. Intensidad armoniosa, espresso o descafeinado.",
    publicado: true,
    items: [
      { nombre: "Americano", detalle: "Grande $7.500.", precio: "$6.000", publicado: true },
      { nombre: "Espresso", precio: "$6.000", publicado: true },
      { nombre: "Espresso doble", precio: "$7.000", publicado: true },
      { nombre: "Cortado", detalle: "Grande $7.500.", precio: "$6.000", publicado: true },
      { nombre: "Café con leche", detalle: "Grande $7.500.", precio: "$6.000", publicado: true },
    ],
  },
];

// ---------------------------------------------------------------------------
// Tour cervecero
// ---------------------------------------------------------------------------

export const tour = {
  intro:
    "KM 24.7 es el Centro de Innovación de Cervecería Patagonia. El recorrido empieza en la mesa de materias primas, sigue por las ollas y los fermentadores, y termina en un mapa de los estilos cerveceros del mundo. Las visitas a la fábrica son para mayores de 18 años.",
  formatos: [
    {
      id: "cata",
      nombre: "Visita con cata",
      descripcion: "Visita guiada al Centro de Innovación y cata de cuatro variedades, para descubrir estilos.",
      incluye: "Cata de cuatro variedades y tapeo regional.",
      duracion: "Alrededor de 1 hora",
      precio: "$90.000 por persona",
      horarios: "Habitualmente a las 15:00 y a las 18:00. Los turnos disponibles se ven al reservar.",
      publicado: true,
    },
    {
      id: "maridaje",
      nombre: "Visita con maridaje",
      descripcion: "Visita guiada al Centro de Innovación y un almuerzo o una cena de tres pasos, cada uno con su cerveza.",
      incluye: "Menú de tres pasos maridado con cervezas de la casa.",
      duracion: "Alrededor de 2 horas",
      precio: "$150.000 por persona",
      horarios: "Habitualmente a las 12:30 y a las 20:00. Los turnos disponibles se ven al reservar.",
      publicado: true,
    },
    {
      id: "visita",
      nombre: "Visita rápida a la fábrica",
      descripcion: "Un recorrido corto y guiado, para sumar a tu comida en el Salón principal. No se vende por separado.",
      incluye: "Media pinta durante el recorrido.",
      duracion: "Alrededor de 20 minutos",
      precio: "$30.000 por persona",
      horarios: "Según cupo y turnos del día. Se pide en el Salón.",
      publicado: true,
    },
    {
      id: "full-access",
      nombre: "Full Access",
      descripcion: "La pinta, la visita a la fábrica y la palestra, si está operativa por clima, seguridad y cupo.",
      incluye: "Una pinta, visita a la fábrica con media pinta y palestra, según disponibilidad.",
      duracion: "Visita de unos 20 minutos y palestra de unos 30",
      precio: "$40.000 por persona",
      horarios: "Se compra en Informes, dentro del predio.",
      publicado: true,
    },
    {
      id: "full-day",
      nombre: "Full Day Patagonia",
      descripcion: "Un día completo con 24.7 Aventura: e-bike por el Circuito Chico, visita a la fábrica y navegación por el Lago Moreno. Desde 16 años; la visita a la fábrica, desde los 18.",
      incluye: "Visita a la fábrica con media pinta, e-bike, navegación, sándwich y brindis.",
      duracion: "De 10:00 a 17:00",
      precio: "$165.000 por persona",
      horarios: "Todos los días, con reserva anticipada. El detalle está en 24.7 Aventura.",
      publicado: true,
    },
  ] as FormatoTour[],
  idiomas: null as string | null,
  cupo: null as string | null,
};

// ---------------------------------------------------------------------------
// Actividades (24.7 Aventura). Fuente: pestaña "Actividades" de la planilla, 24-dic-2026.
// Sin horarios fijos cargados: las salidas se ven al reservar (Kicket o Woki).
// ---------------------------------------------------------------------------

export const actividadesComun = {
  prestador: "24.7 Aventura",
  temporada: "Todos los días, con reserva anticipada y según disponibilidad.",
  encuentro: "En Informes, dentro del predio, 15 minutos antes, con el QR o comprobante de la reserva.",
  cancelacion:
    "Si el parador suspende por clima o seguridad, se reprograma según disponibilidad o se devuelve la seña. Si no avisás y no venís, se cobra el 20 % del valor de la actividad.",
  idiomas: "", // sin confirmar
  noIncluye: "Otros platos y consumos. Se pagan aparte.",
};

export const experiencias: Experiencia[] = [
  {
    "id": "e-bike-full",
    "nombre": "E-Bike Full Experience",
    "resumen": "El Circuito Chico completo en bicicleta eléctrica, con guía y paradas en los miradores.",
    "descripcion": "Recorremos los 24,7 km del Circuito Chico en bicicleta eléctrica, con guía y paradas panorámicas. La duración depende del ritmo del grupo. Al volver te esperan un sándwich, una bebida y la visita a la fábrica.",
    "categoria": "bici",
    "destacada": true,
    "duracion": "2 horas a 2 horas y media",
    "duracionISO": "PT2H30M",
    "horarios": [],
    "dias": "Todos los días, según disponibilidad",
    "cupo": 21,
    "precioAdulto": 120000,
    "precioMenor": null,
    "infantes": "Desde 16 años, con la misma tarifa.",
    "incluye": [
      "E-bike, casco y equipo de seguridad",
      "Guía",
      "Acceso al predio",
      "Bebida",
      "Visita a la fábrica (mayores de 18)",
      "Sándwich de ternera en pan de masa madre o alternativa vegetariana, para retirar en la Carpa / Beer Garden"
    ],
    "noIncluye": [
      "Otros platos y consumos"
    ],
    "llevar": "Ropa cómoda en capas, campera rompeviento, calzado cerrado, protector solar y anteojos de sol.",
    "requisitos": "Desde 16 años cumplidos. De 16 a 17, con firma de madre, padre o tutor y un adulto responsable. Hay que saber andar bien en bicicleta: el guía hace una prueba, ajusta el equipo y decide si es apto. Casco obligatorio.",
    "clima": "Si suspendemos por clima o seguridad, reprogramamos según disponibilidad. Si no se puede, devolvemos lo pagado como seña.",
    "linkCompra": "https://kicket.club/m/247-aventura",
    "publicado": true
  },
  {
    "id": "e-bike-express",
    "nombre": "E-Bike Express",
    "resumen": "Un circuito más corto en bici eléctrica, con guía.",
    "descripcion": "La versión reducida del recorrido, para probar la bici eléctrica sin dedicarle medio día. Con guía, y con sándwich, bebida y visita a la fábrica incluidos.",
    "categoria": "bici",
    "destacada": false,
    "duracion": "1 hora a 1 hora y cuarto",
    "duracionISO": "PT1H15M",
    "horarios": [],
    "dias": "Todos los días, según disponibilidad",
    "cupo": 21,
    "precioAdulto": 80000,
    "precioMenor": null,
    "infantes": "Desde 16 años, con la misma tarifa.",
    "incluye": [
      "E-bike, casco y equipo de seguridad",
      "Guía",
      "Acceso al predio",
      "Bebida",
      "Visita a la fábrica (mayores de 18)",
      "Sándwich de ternera en pan de masa madre o alternativa vegetariana, para retirar en la Carpa / Beer Garden"
    ],
    "noIncluye": [
      "Otros platos y consumos"
    ],
    "llevar": "Ropa cómoda en capas, campera rompeviento, calzado cerrado, protector solar y anteojos de sol.",
    "requisitos": "Desde 16 años cumplidos. De 16 a 17, con firma de madre, padre o tutor y un adulto responsable. Hay que saber andar bien en bicicleta: el guía hace una prueba, ajusta el equipo y decide si es apto. Casco obligatorio.",
    "clima": "Si suspendemos por clima o seguridad, reprogramamos según disponibilidad. Si no se puede, devolvemos lo pagado como seña.",
    "linkCompra": "https://kicket.club/m/247-aventura",
    "publicado": true
  },
  {
    "id": "navegacion-full",
    "nombre": "Navegación Full Experience",
    "resumen": "El Lago Moreno con guía: Isla Conejos y vistas a los cerros López y Capilla.",
    "descripcion": "Navegamos el Lago Moreno y la unión del Moreno Este con el Oeste, con Isla Conejos y vistas a los cerros López y Capilla y a la bahía Llao Llao. A la vuelta, un sándwich, una bebida y la visita a la fábrica.",
    "categoria": "navegacion",
    "destacada": true,
    "duracion": "1 hora y cuarto a 1 hora y media",
    "duracionISO": "PT1H30M",
    "horarios": [],
    "dias": "Todos los días, según disponibilidad",
    "cupo": 16,
    "precioAdulto": 85000,
    "precioMenor": {
      "precio": 42500,
      "edades": "de 10 años"
    },
    "infantes": "Sin edad mínima.",
    "incluye": [
      "Navegación con capitán o guía habilitado",
      "Chaleco salvavidas",
      "Acceso al predio",
      "Bebida",
      "Visita a la fábrica (mayores de 18)",
      "Sándwich de ternera en pan de masa madre o alternativa vegetariana, para retirar en la Carpa / Beer Garden"
    ],
    "noIncluye": [
      "Otros platos y consumos"
    ],
    "llevar": "Abrigo, campera rompeviento, protector solar y anteojos de sol.",
    "requisitos": "Apta para todo público, sujeta a la evaluación de seguridad del capitán. Chaleco salvavidas obligatorio para todos, también para chicos.",
    "clima": "Si suspendemos por clima o seguridad, reprogramamos según disponibilidad. Si no se puede, devolvemos lo pagado como seña.",
    "linkCompra": "https://kicket.club/m/247-aventura",
    "publicado": true
  },
  {
    "id": "navega-express",
    "nombre": "Navegación Express",
    "resumen": "Una navegación corta por el Lago Moreno, para sumar a tu mesa o a tu visita al parador.",
    "descripcion": "Un recorrido corto y guiado por el Lago Moreno, según clima, seguridad y cupo. No se vende suelta por internet: la podés sumar cuando reservás tu mesa en el Salón principal, a $30.000 por persona ($15.000 los menores de 10 años), o comprarla en el predio. No incluye bebida ni visita a la fábrica.",
    "categoria": "navegacion",
    "destacada": false,
    "duracion": "30 a 45 minutos",
    "duracionISO": "PT45M",
    "horarios": [],
    "dias": "En el predio, según clima y cupo",
    "cupo": 16,
    "precioAdulto": 35000,
    "precioMenor": {
      "precio": 17500,
      "edades": "de 10 años"
    },
    "infantes": "Sin edad mínima.",
    "incluye": [
      "Navegación con capitán o guía habilitado",
      "Chaleco salvavidas"
    ],
    "noIncluye": [
      "Otros platos y consumos"
    ],
    "llevar": "Abrigo, campera rompeviento, protector solar y anteojos de sol.",
    "requisitos": "Apta para todo público, sujeta a la evaluación de seguridad del capitán. Chaleco salvavidas obligatorio para todos, también para chicos.",
    "clima": "Si suspendemos por clima o seguridad, reprogramamos según disponibilidad. Si no se puede, devolvemos lo pagado como seña.",
    "linkCompra": null,
    "publicado": true
  },
  {
    "id": "full-day",
    "nombre": "Full Day Patagonia",
    "resumen": "Un día entero: e-bike a la mañana, visita a la fábrica, sándwich y navegación a la tarde.",
    "descripcion": "A las 10:00 salimos en e-bike por el Circuito Chico. A las 12:30 visitamos la fábrica, con media pinta para mayores de 18. A las 13:00 hay una pausa con el sándwich incluido; si preferís almorzar en el Salón, se paga aparte. A las 15:30 navegamos el Lago Moreno unos 75 minutos y a las 17:00 cerramos con un brindis. Los horarios son orientativos.",
    "categoria": "combinada",
    "destacada": true,
    "duracion": "De 10:00 a 17:00",
    "duracionISO": "PT7H",
    "horarios": [
      "10:00"
    ],
    "dias": "Todos los días, según disponibilidad",
    "cupo": 16,
    "precioAdulto": 165000,
    "precioMenor": null,
    "infantes": "Desde 16 años, con la misma tarifa.",
    "incluye": [
      "E-bike, casco y equipo de seguridad",
      "Navegación con chaleco salvavidas",
      "Guía",
      "Acceso al predio",
      "Visita a la fábrica (mayores de 18)",
      "Sándwich de ternera en pan de masa madre o alternativa vegetariana, para retirar en la Carpa / Beer Garden",
      "Brindis de cierre"
    ],
    "noIncluye": [
      "Otros platos y consumos"
    ],
    "llevar": "Ropa cómoda en capas, campera rompeviento, calzado cerrado, protector solar y anteojos de sol.",
    "requisitos": "Desde 16 años cumplidos. De 16 a 17, con firma de madre, padre o tutor y un adulto responsable. Hay que saber andar bien en bicicleta: el guía hace una prueba, ajusta el equipo y decide si es apto. Casco obligatorio. En la navegación, chaleco obligatorio.",
    "clima": "Si suspendemos por clima o seguridad, reprogramamos según disponibilidad. Si no se puede, devolvemos lo pagado como seña.",
    "linkCompra": "https://kicket.club/m/247-aventura",
    "publicado": true
  },
  {
    "id": "half-day",
    "nombre": "Half Day Patagonia",
    "resumen": "Medio día: elegís e-bike o navegación, con visita a la fábrica, sándwich y brindis.",
    "descripcion": "Elegís e-bike por el Circuito Chico o navegación por el Lago Moreno. A las 12:30 visitamos la fábrica, con media pinta para mayores de 18, y después hay sándwich y brindis. Los horarios son orientativos.",
    "categoria": "combinada",
    "destacada": false,
    "duracion": "De 10:00 a 15:00",
    "duracionISO": "PT5H",
    "horarios": [
      "10:00"
    ],
    "dias": "Todos los días, según disponibilidad",
    "cupo": 16,
    "precioAdulto": 110000,
    "precioMenor": {
      "precio": 77000,
      "edades": "de 10 años, con navegación"
    },
    "infantes": "Con e-bike, desde 16 años.",
    "incluye": [
      "E-bike con casco o navegación con chaleco, a elección",
      "Guía",
      "Acceso al predio",
      "Visita a la fábrica (mayores de 18)",
      "Sándwich de ternera en pan de masa madre o alternativa vegetariana, para retirar en la Carpa / Beer Garden",
      "Brindis"
    ],
    "noIncluye": [
      "Otros platos y consumos"
    ],
    "llevar": "Ropa cómoda en capas, campera rompeviento, calzado cerrado, protector solar y anteojos de sol.",
    "requisitos": "Con e-bike: desde 16 años cumplidos. De 16 a 17, con firma de madre, padre o tutor y un adulto responsable. Hay que saber andar bien en bicicleta: el guía hace una prueba, ajusta el equipo y decide si es apto. Casco obligatorio. Con navegación: sin edad mínima, chaleco obligatorio.",
    "clima": "Si suspendemos por clima o seguridad, reprogramamos según disponibilidad. Si no se puede, devolvemos lo pagado como seña.",
    "linkCompra": "https://www.wokiapp.com/reservas/patagonia/experiencias",
    "publicado": true
  },
  {
    "id": "palestra",
    "nombre": "Palestra",
    "resumen": "Escalada en muro, con asistencia y equipo de seguridad.",
    "descripcion": "Un turno individual en la palestra del parador, con instructor, arnés y equipo de seguridad. Suelen ser dos o tres ascensos, según la energía de cada uno.",
    "categoria": "escalada",
    "destacada": false,
    "duracion": "Unos 30 minutos",
    "duracionISO": "PT30M",
    "horarios": [],
    "dias": "Todos los días, según disponibilidad",
    "cupo": 3,
    "precioAdulto": 15000,
    "precioMenor": null,
    "infantes": "Sin edad mínima fija: el instructor evalúa si el equipo ajusta bien. Misma tarifa para todos.",
    "incluye": [
      "Instructor",
      "Arnés y equipo de seguridad",
      "Acceso al predio con compra anticipada"
    ],
    "noIncluye": [
      "Otros platos y consumos"
    ],
    "llevar": "Ropa cómoda y calzado cerrado.",
    "requisitos": "El instructor evalúa aptitud y ajuste del arnés antes de autorizar la actividad.",
    "clima": "Si suspendemos por clima o seguridad, reprogramamos según disponibilidad. Si no se puede, devolvemos lo pagado como seña.",
    "linkCompra": "https://kicket.club/m/247-aventura",
    "publicado": true
  }
];

// ---------------------------------------------------------------------------
// Eventos
// ---------------------------------------------------------------------------

export const eventos = {
  intro:
    "Armamos propuestas a medida para eventos privados y sociales en el parador: casamientos, cumpleaños, reuniones de empresa y celebraciones, con la cocina y la cerveza de la casa.",
  tipos: ["Casamientos", "Cumpleaños y celebraciones", "Reuniones y eventos de empresa"],
  capacidad: null as string | null,
  incluye: null as string | null,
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
  email: "mkt@patagoniabariloche.com",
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
    "Sumar puntos mostrando tu QR y canjearlos en el Mercado Patagonia.",
  ],
  explorador: {
    texto: "Al crear tu pasaporte entrás como Explorador, la categoría inicial para todos los visitantes.",
    beneficios: [
      {
        titulo: "Menús especiales",
        texto: "Menús exclusivos para el programa en la Góndola y el Jardín Cervecero. Mostrá tu tarjeta digital y preguntá en caja cuál es el del día.",
        vigencia: "Todo el año",
        publicado: false,
      },
      {
        titulo: "Descuento en el Mercado Patagonia",
        texto: "En productos seleccionados del Mercado Patagonia, con compras de más de $20.000.",
        vigencia: "Invierno",
        revisar: "La web vieja dice 20 % en el título y 25 % en el texto, y suma una etiqueta \"40 % latas\". Confirmar el beneficio vigente.",
        publicado: false,
      },
    ] satisfies Beneficio[],
  },
  residente: {
    texto:
      "Para quienes viven en Bariloche o Dina Huapi. Pedí la acreditación con una foto de tu DNI: puede demorar hasta 48 horas hábiles.",
    beneficios: [
      { titulo: "10 % de reintegro", texto: "El 10 % de lo que consumís vuelve a tu billetera para tu próxima visita. No es un descuento en el momento.", vigencia: "Todo el año", publicado: true },
      { titulo: "Ingreso gratuito", texto: "Para residentes de Bariloche y Dina Huapi.", vigencia: "Todo el año", publicado: true },
      { titulo: "Menús especiales", texto: "Menús exclusivos en la Góndola y el Jardín Cervecero. Mostrá tu tarjeta digital en caja.", vigencia: "Todo el año", publicado: false },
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
    "El parador está en el km 24,7 de la Ruta Provincial 77, sobre el Circuito Chico, en San Carlos de Bariloche.",
  auto: "En auto, taxi, remís o aplicación, por el Circuito Chico hasta el km 24,7. Los pasajeros pueden bajar en el ingreso.",
  estacionamiento: "Gratis, con lugar limitado según el día. Tienen prioridad las personas con discapacidad o movilidad reducida. No entran motorhomes." as string | null,
  transporte: "Líneas 10 y 13. Verificá horarios y recorridos antes de salir." as string | null,
  bici: "Si recorrés el Circuito Chico en bici, el parador es una parada natural del recorrido.",
};

// ---------------------------------------------------------------------------
// Preguntas frecuentes (solo las que tienen respuesta entran en los datos estructurados)
// ---------------------------------------------------------------------------

export const preguntas: Pregunta[] = [
  { pregunta: "¿Hay que reservar?", respuesta: "Para comer en el Salón principal conviene reservar: las reservas online son para hasta 10 personas; si son más, escribinos y lo coordina el equipo. La Carpa, el Beer Garden y el Mirador se usan sin reserva, por orden de llegada.", publicado: true },
  { pregunta: "¿Qué horarios tienen?", respuesta: "En verano e invierno el Salón abre de 12:00 a 00:00, con cocina hasta las 23:00. En mayo, junio, octubre y noviembre, de 12:00 a 22:00. El 24 y el 31 de diciembre cerramos a las 19:00.", publicado: true },
  { pregunta: "¿Dónde queda KM 24.7?", respuesta: "En la Ruta Provincial 77, km 24,7, sobre el Circuito Chico de San Carlos de Bariloche, Río Negro. En colectivo llegan las líneas 10 y 13.", publicado: true },
  { pregunta: "¿Cómo funciona el ingreso al predio?", respuesta: "Se ingresa con una pinta de ingreso ($12.000), que se canjea por la consumición. No la pagan los menores de 18, los residentes de Bariloche y Dina Huapi, los mayores de 65, ni quienes tienen reserva en el Salón principal o una actividad comprada por anticipado.", publicado: true },
  { pregunta: "¿Tienen opciones sin gluten?", respuesta: "Hay empanadas de terceros certificadas, que se sirven en su envoltorio cerrado, y cerveza Michelob sin TACC, cuando haya. Si tenés una alergia o intolerancia, consultá a Cocina antes de pedir.", publicado: true },
  { pregunta: "¿Tienen opciones vegetarianas?", respuesta: "Sí, por ejemplo el hummus de remolacha, el risotto de calabaza asada, la ensalada de la huerta y la empanada de hongos y queso.", publicado: true },
  { pregunta: "¿Se puede ir con chicos?", respuesta: "Sí. Hay menú infantil y la navegación no tiene edad mínima. Las salidas en e-bike son desde los 16 años y las visitas a la fábrica, desde los 18.", publicado: true },
  { pregunta: "¿Se puede ir con mascotas?", respuesta: "Sí, en los espacios abiertos y siempre con correa. No entran al Salón principal.", publicado: true },
  { pregunta: "¿Hay estacionamiento?", respuesta: "Sí, gratis y con lugar limitado según el día. Tienen prioridad las personas con discapacidad o movilidad reducida. No entran motorhomes.", publicado: true },
  { pregunta: "¿Es accesible con silla de ruedas?", respuesta: "Por el camino de lajas se llega al Salón principal, que tiene rampa al deck y baño adaptado en planta baja. La Carpa y el Jardín Cervecero también son accesibles. No todos los senderos y actividades lo son: consultanos tu caso.", publicado: true },
  { pregunta: "¿Qué medios de pago aceptan?", respuesta: "Tarjetas de crédito y débito, QR, Mercado Pago y efectivo.", publicado: true },
  { pregunta: "¿Cuánto cuesta visitar la fábrica?", respuesta: "La visita con cata cuesta $90.000 por persona y la visita con maridaje, $150.000. Si comés en el Salón principal podés sumar una visita rápida por $30.000. Son para mayores de 18 años.", publicado: true },
  { pregunta: "¿Qué actividades hay?", respuesta: "E-bike por el Circuito Chico (desde $80.000 por persona), navegación por el Lago Moreno ($85.000), palestra ($15.000) y programas de medio día y de día completo (desde $110.000).", publicado: true },
  { pregunta: "¿Qué pasa si suspenden una actividad por el clima?", respuesta: "Se reprograma según disponibilidad. Si no se puede, se devuelve lo pagado como seña.", publicado: true },
  { pregunta: "¿Hacen eventos privados?", respuesta: "Sí. Armamos propuestas a medida para casamientos, empresas y celebraciones. Escribinos con la fecha, la cantidad de personas y el tipo de evento.", publicado: true },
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
    "Si te gusta la gastronomía, la cerveza o la montaña, y querés trabajar en el Circuito Chico, postulate y contanos en qué área te gustaría estar.",
  areas: ["Salón y atención al público", "Cocina", "Cervecería y barra", "Actividades y guías"],
  // El formulario de 24/7 (Bitrix). El mail queda de respaldo si algún día lo apagan.
  formulario: "https://patagonia.bitrix24.site/trabajaconnosotros/" as string | null,
  email: "rrhh@patagoniabariloche.com",
  busquedasAbiertas: [] as { puesto: string; detalle: string }[],
};

// ---------------------------------------------------------------------------
// Redirecciones 301 de la web vieja (se activan cuando el dominio apunte acá)
// ---------------------------------------------------------------------------

export const redirecciones: { desde: string; hacia: string }[] = [
  { desde: "/merchandising/", hacia: "/tienda/" },
  { desde: "/aventura/", hacia: "/actividades/" },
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
  // Apagados: son de muestra, falta la lista de 24/7. Sin productos, la tienda no aparece en el menú.
  productos: [
    { nombre: "Taza enlozada Ida Estelar", categoria: "Tazas", detalle: "Taza enlozada con la ilustración de la Ida Estelar.", precio: "$18.000", publicado: false },
    { nombre: "Cuaderno Patagonia", categoria: "Papelería", detalle: "Cuaderno liso A5 con tapa del Fitz Roy, de Monoblock.", precio: "$22.000", publicado: false },
    { nombre: "Llavero Patagonia", categoria: "Llaveros", detalle: "Llavero largo con el logo de Patagonia.", precio: "$6.500", publicado: false },
    { nombre: "Vaso pinta KM 24.7", categoria: "Vasos", detalle: "Vaso pinta de vidrio con el logo del parador.", precio: "$12.000", publicado: false },
    { nombre: "Gorra Patagonia", categoria: "Indumentaria", detalle: "Gorra trucker con el logo bordado.", precio: "$28.000", publicado: false },
    { nombre: "Remera KM 24.7", categoria: "Indumentaria", detalle: "Remera de algodón con la ilustración del Circuito Chico.", precio: "$32.000", publicado: false },
  ],
};

export const MAXIMO_PESTANAS_PROPIAS = 2;

/** Direcciones que usa el sitio: una página propia no puede usarlas. */
export const SLUGS_RESERVADOS = [
  "carta", "tour-cervecero", "actividades", "eventos", "jardin-botanico", "pasaporte",
  "como-llegar", "preguntas-frecuentes", "recorrido-virtual", "trabajo", "novedades", "tienda", "merchandising", "aventura", "fotos", "qr",
  "api", "admin", "backoffice", "reservar", "sitemap.xml", "robots.txt",
];

export const paginasPropias: PaginaPropia[] = [
  {
    slug: "restaurante",
    tipo: "pagina",
    enMenu: false,
    menu: "Restaurante",
    titulo: "Restaurante: reservá una mesa",
    descripcion:
      "Reservá una mesa en el restaurante de KM 24.7 Cervecería Patagonia, en el Circuito Chico de Bariloche: cocina regional, servicio a la mesa y cerveza propia.",
    h1: "Reservá una mesa",
    bajada: "El Salón principal es nuestro restaurante: servicio a la mesa, la cocina más completa y las cervezas de la casa.",
    bloques: [
      {
        titulo: "Hasta 10 personas: reserva online",
        parrafos: [
          "Elegís día, horario y cantidad de personas, y ves los lugares disponibles en el momento.",
          "Reservar no tiene costo y con tu reserva confirmada no pagás el ingreso al predio.",
        ],
        boton: { texto: "Ver disponibilidad", href: "https://patagonia.wokiapp.com" },
      },
      {
        titulo: "Más de 10 personas: con el equipo",
        parrafos: [
          "Contanos día, horario y cantidad de personas, y el equipo te confirma. Hasta esa confirmación, la mesa no está reservada.",
          "Si quieren organizar un evento, armamos una propuesta a medida.",
        ],
        boton: { texto: "Grupos y eventos", href: "/eventos/" },
      },
      {
        titulo: "Si ya estás en el predio y no hay mesa",
        parrafos: ["Anotate en la lista de espera de hoy. Es solo para quienes ya están en el parador y no asegura una mesa."],
        boton: { texto: "Anotarme en la lista de hoy", href: "https://patagonia.wokiapp.com/walkins" },
      },
      {
        titulo: "Cancelaciones",
        parrafos: [
          "Se cancela sin cargo por el mismo medio por el que reservaste. Si no avisás y no venís, corresponde el valor de una pinta por persona (hoy $12.000).",
        ],
        boton: { texto: "Ver la carta", href: "/carta/" },
      },
    ],
    publicado: true,
  },
  {
    slug: "sin-reserva",
    tipo: "pagina",
    enMenu: false,
    menu: "Vení sin reserva",
    titulo: "Vení sin reserva: accesos",
    descripcion:
      "Visitá KM 24.7 Cervecería Patagonia sin reserva: Carpa, Beer Garden, miradores y comida para llevar en Bariloche. Precios de Acceso General y de Full Access.",
    h1: "Vení sin reserva",
    bajada: "Elegí cómo disfrutar Patagonia. Si venís sin reserva, podés adquirir tu acceso y disfrutarlo a tu ritmo.",
    bloques: [
      {
        titulo: "Acceso General · $12.000",
        parrafos: ["Incluye una bebida: tu ingreso se canjea por una pinta."],
      },
      {
        titulo: "Full Access · $40.000",
        parrafos: [
          "Incluye una bebida, la visita a la fábrica con media pinta (unos 20 minutos) y la palestra, si está operativa por clima, seguridad y cupo. Para mayores de 18 años.",
        ],
      },
      {
        titulo: "Condiciones",
        parrafos: [
          "No pagan el ingreso: menores de 18 años, residentes de Bariloche y Dina Huapi, mayores de 65, y quienes tienen una reserva confirmada en el Salón principal o una actividad de 24.7 Aventura comprada por anticipado.",
          "Los accesos se compran en Informes, al llegar. Las experiencias dependen de la disponibilidad del día.",
          "Comprar un acceso no reserva una mesa en el Salón principal.",
        ],
        boton: { texto: "Reservar una mesa", href: "/restaurante/" },
      },
      {
        titulo: "Carpa y Beer Garden",
        parrafos: [
          "Retirás tu comida y la disfrutás donde quieras: en la Carpa, que es cubierta, en un mirador o bajo un árbol. Es por orden de llegada.",
        ],
      },
      {
        titulo: "Mirador",
        parrafos: ["Comida al paso, como panchos y hamburguesas, para seguir recorriendo."],
      },
      {
        titulo: "Para recorrer",
        parrafos: [
          "El Jardín Botánico de plantas nativas, los senderos, el lupular y el muelle sobre el Lago Moreno. Tu mascota es bienvenida al aire libre, con correa.",
        ],
        boton: { texto: "Conocer el Jardín Botánico", href: "/jardin-botanico/" },
      },
    ],
    publicado: true,
  },
  {
    slug: "shows",
    tipo: "pagina",
    enMenu: true,
    menu: "Shows",
    titulo: "Shows: agenda y entradas",
    descripcion:
      "Shows en KM 24.7 Cervecería Patagonia, en Bariloche: Bándalos Chinos y Zoe Gotusso en el ciclo Rock & Fire de enero de 2027, con entradas por Boletera.",
    h1: "Shows en el km 24,7",
    bajada: "Música al aire libre y de pie, en el Circuito Chico. Pueden suspenderse por mal clima.",
    bloques: [
      {
        titulo: "Bándalos Chinos · Rock & Fire",
        parrafos: ["Domingo 10 de enero de 2027, 19:00. Entradas desde $50.000."],
        boton: { texto: "Comprar entradas", href: "https://www.boletera.com.ar/patagoniabariloche/bandalos-chino-rock-fire" },
      },
      {
        titulo: "Zoe Gotusso · Rock & Fire",
        parrafos: ["Sábado 23 de enero de 2027, 19:00. Entradas desde $50.000."],
        boton: { texto: "Comprar entradas", href: "https://www.boletera.com.ar/patagoniabariloche/zoe-gotusso-presenta-rock-fire" },
      },
      {
        titulo: "Toda la agenda",
        parrafos: ["Las próximas fechas y las entradas disponibles están en Boletera."],
        boton: { texto: "Ver la agenda", href: "https://www.boletera.com.ar/u/patagoniabariloche" },
      },
    ],
    publicado: true,
    hasta: "2027-01-23",
  },
  {
    slug: "regala-patagonia",
    tipo: "pagina",
    enMenu: false,
    menu: "Gift card",
    titulo: "Gift card Regalá Patagonia",
    descripcion:
      "Gift card de KM 24.7 Cervecería Patagonia, en Bariloche: elegís el monto, el diseño y la dedicatoria, y llega por mail. Sirve para comer, visitas y Aventura.",
    h1: "Regalá Patagonia",
    bajada: "Una gift card para usar en gastronomía, visitas a la fábrica y 24.7 Aventura.",
    bloques: [
      {
        titulo: "Cómo funciona",
        parrafos: [
          "Elegís el monto, el diseño y la dedicatoria, y se manda por mail.",
          "Vale 365 días desde la compra, se usa una sola vez y no tiene devolución.",
        ],
        boton: { texto: "Regalar", href: "https://www.wokiapp.com/reservas/patagonia/giftcards/tarjeta-de-regalo" },
      },
    ],
    publicado: true,
  },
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
