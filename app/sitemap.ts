import type { MetadataRoute } from "next";
import { paginas } from "@/content/sitio";
import { SITIO_URL } from "@/lib/config";
import { notasVisibles, propiasVisibles } from "@/lib/propias";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const fijas = Object.values(paginas).map((p) => ({
    url: `${SITIO_URL}${p.ruta}`,
    lastModified: new Date(),
    changeFrequency: (p.ruta === "/" || p.ruta === "/carta/" ? "weekly" : "monthly") as "weekly" | "monthly",
    priority: p.ruta === "/" ? 1 : 0.7,
  }));
  const propias = propiasVisibles()
    .filter((p) => !p.ejemplo)
    .map((p) => ({ url: `${SITIO_URL}/${p.slug}/`, lastModified: new Date(), priority: 0.6 }));
  const notas = notasVisibles().map((n) => ({ url: `${SITIO_URL}/novedades/${n.slug}/`, lastModified: new Date(n.fecha), priority: 0.5 }));
  return [...fijas, ...propias, ...notas];
}
