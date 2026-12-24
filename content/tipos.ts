// Tipos del contenido del sitio. En la etapa 2 estos mismos datos van a venir
// del protocolo (datos del lugar) y de la pestaña Web del backoffice.
// Regla del sitio: un valor `null` significa "falta el dato". En la versión de
// prueba se muestra como "a confirmar"; en la versión final no se muestra.

export type Publicable = {
  /** Apagar no borra: se vuelve a prender cuando quieran. */
  publicado: boolean;
  /** Fechas opcionales (AAAA-MM-DD) entre las que se muestra. */
  desde?: string;
  hasta?: string;
};

export type Enlace = { texto: string; href: string };

/** Una foto de la cuenta: la sirve el sitio en /fotos/<id> (la guarda el protocolo, §50). */
export type Foto = { src: string; alt: string };

export type HorarioDia = {
  /** 0 = domingo ... 6 = sábado */
  dia: number;
  abre: string; // "12:00"
  cierra: string; // "23:30"
};

export type Temporada = {
  nombre: string;
  desde: string; // MM-DD
  hasta: string; // MM-DD
  dias: HorarioDia[];
};

export type Lugar = {
  nombre: string;
  nombreCorto: string;
  frase: string;
  descripcionCorta: string;
  direccion: {
    calle: string;
    localidad: string;
    region: string;
    codigoPostal: string | null;
    pais: string;
  };
  geo: { lat: number; lng: number; confirmado: boolean };
  telefono: string | null;
  whatsapp: { numero: string; confirmado: boolean };
  email: string | null;
  horarios: Temporada[] | null;
  excepciones: { fecha: string; texto: string }[];
  redes: Enlace[];
  marca: { nombre: string; wikidata: string };
  rangoPrecios: string;
  cocina: string[];
};

export type Aviso = Publicable & { texto: string };

export type Pagina = {
  ruta: string;
  menu: string;
  titulo: string; // <title>, sin el sufijo de marca
  descripcion: string; // 140 a 160 caracteres
  h1: string;
  /** Foto de arriba de la página (sin foto, queda el dibujo). */
  foto?: Foto | null;
  /** false = oculta: la página no existe y nada la enlaza. Sin el dato, publicada. */
  publicado?: boolean;
};

export type Espacio = {
  id: string;
  titulo: string;
  texto: string;
  enlace?: Enlace | null;
  secundario?: Enlace | null;
  revisar?: string | null;
  foto?: Foto | null;
};

export type Destacado = { titulo: string; texto: string; href: string; foto?: Foto | null };

export type Inicio = { bajada: string; espacios: Espacio[]; destacados: Destacado[] };

/** Algo que se vende en el parador (merchandising, obsequios): se muestra, no se vende online. */
export type Producto = Publicable & {
  nombre: string;
  categoria?: string | null;
  detalle?: string | null;
  precio?: string | null;
  foto?: Foto | null;
};

export type Tienda = { intro: string; aviso?: string | null; productos: Producto[] };

export type ItemCarta = {
  nombre: string;
  detalle?: string;
  precio: string | null;
  /** Alérgenos de la lista oficial del local. null = sin dato. */
  alergenos?: string[] | null;
  sinTacc?: boolean;
  publicado: boolean;
  foto?: Foto | null;
};

export type SeccionCarta = {
  id: string;
  nombre: string;
  intro?: string;
  items: ItemCarta[];
  publicado: boolean;
};

export type Experiencia = Publicable & {
  id: string;
  nombre: string;
  resumen: string;
  descripcion: string;
  categoria: "bici" | "navegacion" | "escalada" | "combinada";
  destacada: boolean;
  duracion: string;
  duracionISO: string;
  horarios: string[];
  dias: string;
  cupo: number;
  precioAdulto: number;
  precioMenor: { precio: number; edades: string } | null;
  infantes: string;
  incluye: string[];
  noIncluye: string[];
  llevar: string;
  requisitos: string;
  clima: string;
  linkCompra: string | null;
  /** El producto del protocolo cuando está vinculado: nombre y precio salen de ahí. */
  productId?: string | null;
  foto?: Foto | null;
};

export type FormatoTour = Publicable & {
  id: string;
  nombre: string;
  descripcion: string;
  incluye: string | null;
  duracion: string | null;
  precio: string | null;
  horarios: string | null;
  foto?: Foto | null;
};

export type Pregunta = Publicable & { pregunta: string; respuesta: string | null };

export type Planta = {
  comun: string;
  cientifico: string;
  descripcion: string | null;
  revisar?: boolean;
  foto?: Foto | null;
};

export type Proyecto = {
  nombre: string;
  texto: string[];
  equipo?: string;
};

export type Beneficio = Publicable & {
  titulo: string;
  texto: string;
  vigencia: string;
  revisar?: string;
};

/** Bloque de una página propia o de una nota. */
export type FormaDeBloque = "texto" | "foto-derecha" | "foto-izquierda" | "foto-ancha" | "tarjetas" | "galeria" | "destacado" | "formulario";

/** Un formulario de Bitrix24: solo cuál es. El script lo escribe el sitio (components/FormularioBitrix). */
export type FormularioDeBitrix = { loader: string; id: number; sec: string };

export type TarjetaDeBloque = { titulo: string; texto?: string | null; foto?: Foto | null; boton?: Enlace | null };

export type Bloque = {
  /** Cómo se ve: una de las formas del sitio (sin dato, texto). */
  forma?: FormaDeBloque;
  titulo?: string;
  parrafos: string[];
  foto?: Foto | null;
  boton?: Enlace | null;
  /** Solo las dibuja la forma "tarjetas". */
  tarjetas?: TarjetaDeBloque[];
  /** Solo las dibuja la forma "galeria". */
  fotos?: Foto[];
  /** Solo lo dibuja la forma "formulario". */
  formulario?: FormularioDeBitrix | null;
};

/**
 * Página que crea 24/7 desde la plantilla fija (etapa 2: desde el backoffice).
 * La dirección queda fija al publicar. Hasta 2 pueden ir al menú.
 */
export type PaginaPropia = Publicable & {
  slug: string;
  tipo: "pagina" | "promocion";
  enMenu: boolean;
  menu: string;
  titulo: string;
  descripcion: string; // 140 a 160 caracteres
  h1: string;
  bajada?: string;
  /** Foto de arriba; sin foto queda el dibujo. */
  foto?: Foto | null;
  bloques: Bloque[];
  /** Solo para mostrar en la versión de prueba (no se publica nunca). */
  ejemplo?: boolean;
};

export type Nota = Publicable & {
  slug: string;
  categoria: "jardin" | "cerveceria" | "parador";
  fecha: string; // ISO: AAAA-MM o AAAA-MM-DD
  fechaTexto: string;
  titulo: string;
  descripcion: string; // 140 a 160 caracteres
  resumen: string;
  /** Foto de arriba; sin foto queda el dibujo. */
  foto?: Foto | null;
  bloques: Bloque[];
};
