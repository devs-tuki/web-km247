import type { Metadata } from "next";
import { lugar, paginas } from "@/content/sitio";
import { INDEXAR, SITIO_URL, SUFIJO_TITULO } from "./config";

export function metadatos(clave: keyof typeof paginas): Metadata {
  const p = paginas[clave];
  const esInicio = p.ruta === "/";
  const titulo = esInicio ? p.titulo : `${p.titulo} · ${SUFIJO_TITULO}`;
  const url = `${SITIO_URL}${p.ruta}`;
  return {
    title: { absolute: titulo },
    description: p.descripcion,
    alternates: { canonical: url },
    robots: INDEXAR ? { index: true, follow: true } : { index: false, follow: false, nocache: true },
    openGraph: {
      type: "website",
      locale: "es_AR",
      siteName: lugar.nombre,
      title: titulo,
      description: p.descripcion,
      url,
      images: [{ url: `${SITIO_URL}/og.png`, width: 1200, height: 630, alt: lugar.nombre }],
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: p.descripcion,
      images: [`${SITIO_URL}/og.png`],
    },
  };
}
