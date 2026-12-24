// De dónde sale el contenido del sitio.
// - Conectado (TUKI_SITE_API y TUKI_SITE_KEY en Vercel): del protocolo de Tuki, que
//   guarda lo que la cuenta edita en el backoffice ("Sitio web"). Se vuelve a leer
//   cada 30 segundos como máximo: lo que se publica se ve en menos de un minuto.
// - Sin conexión (desarrollo, prueba): del archivo content/sitio.ts.
// Si el protocolo no responde, la página no se regenera: se sigue mostrando la
// última versión buena (nunca se vuelve al archivo con datos viejos).
import { cache } from "react";
import { contenidoLocal, type Contenido } from "@/content/local";
import { conFotosProvisorias } from "./fotos-provisorias";
import { sinEnlacesOcultos } from "./ocultas";

const API = (process.env.TUKI_SITE_API || "").replace(/\/$/, "");
const CLAVE = process.env.TUKI_SITE_KEY || "";

export const CONECTADO = Boolean(API && CLAVE);
/** Segundos entre lecturas del protocolo. */
export const REVALIDAR = 30;

export type { Contenido };

/** El protocolo manda null donde el archivo no pone nada: se igualan para que el sitio trate igual a los dos. */
function sinNulos<T>(valor: T): T {
  if (Array.isArray(valor)) return valor.map(sinNulos) as T;
  if (valor && typeof valor === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(valor)) if (v !== null) out[k] = sinNulos(v);
    return out as T;
  }
  return valor;
}

/**
 * Si el sitio estrena una página antes que el protocolo (o el contenido se guardó antes de que
 * existiera), esa parte sale del archivo hasta que la cuenta la edite. Nunca se rompe el sitio.
 */
function completar(c: Contenido): Contenido {
  const out = { ...contenidoLocal, ...c } as Contenido;
  out.paginas = { ...contenidoLocal.paginas, ...c.paginas };
  return out;
}

export const contenido = cache(async (): Promise<Contenido> => {
  if (!CONECTADO) return conFotosProvisorias(sinEnlacesOcultos(contenidoLocal));
  const res = await fetch(`${API}/v1/content`, {
    headers: { "X-Site-Key": CLAVE },
    next: { revalidate: REVALIDAR, tags: ["contenido"] },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`contenido: el protocolo respondió ${res.status}`);
  const cuerpo = (await res.json()) as { content?: Contenido };
  const c = cuerpo.content;
  if (!c || typeof c !== "object" || !c.lugar || !c.paginas) throw new Error("contenido: llegó vacío");
  return conFotosProvisorias(sinEnlacesOcultos(completar(sinNulos(c))));
});

/** La dirección de una foto de la cuenta en el protocolo (solo la usa el servidor del sitio). */
export function urlFotoProtocolo(id: string): string | null {
  if (!CONECTADO || !/^[A-Za-z0-9_-]{8,40}$/.test(id)) return null;
  return `${API}/v1/photos/${id}`;
}

export const CLAVE_SITIO = CLAVE;
