import type { Metadata } from "next";
import { contenido } from "./contenido";
import { INDEXAR, SITIO_URL, SUFIJO_TITULO } from "./config";

export async function metadatosDe({
  titulo,
  descripcion,
  ruta,
  absoluto = false,
  indexable = true,
  tipo = "website",
}: {
  titulo: string;
  descripcion: string;
  ruta: string;
  absoluto?: boolean;
  indexable?: boolean;
  tipo?: "website" | "article";
}): Promise<Metadata> {
  const { lugar } = await contenido();
  const t = absoluto ? titulo : `${titulo} · ${SUFIJO_TITULO}`;
  const url = `${SITIO_URL}${ruta}`;
  const indexar = INDEXAR && indexable;
  return {
    title: { absolute: t },
    description: descripcion,
    alternates: { canonical: url },
    robots: indexar ? { index: true, follow: true } : { index: false, follow: false, nocache: true },
    openGraph: {
      type: tipo,
      locale: "es_AR",
      siteName: lugar.nombre,
      title: t,
      description: descripcion,
      url,
      images: [{ url: `${SITIO_URL}/og.png`, width: 1200, height: 630, alt: lugar.nombre }],
    },
    twitter: { card: "summary_large_image", title: t, description: descripcion, images: [`${SITIO_URL}/og.png`] },
  };
}

export async function metadatos(clave: string): Promise<Metadata> {
  const p = (await contenido()).paginas[clave];
  return metadatosDe({ titulo: p.titulo, descripcion: p.descripcion, ruta: p.ruta, absoluto: p.ruta === "/" });
}
