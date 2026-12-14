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
};

export type ItemCarta = {
  nombre: string;
  detalle?: string;
  precio: string | null;
  /** Alérgenos de la lista oficial del local. null = sin dato. */
  alergenos?: string[] | null;
  sinTacc?: boolean;
  publicado: boolean;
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
  categoria: "bici" | "navegacion" | "combinada";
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
};

export type FormatoTour = Publicable & {
  id: string;
  nombre: string;
  descripcion: string;
  incluye: string | null;
  duracion: string | null;
  precio: string | null;
  horarios: string | null;
};

export type Pregunta = Publicable & { pregunta: string; respuesta: string | null };

export type Planta = {
  comun: string;
  cientifico: string;
  descripcion: string | null;
  revisar?: boolean;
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
