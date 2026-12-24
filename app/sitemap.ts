import type { MetadataRoute } from "next";
import { contenido } from "@/lib/contenido";
import { SITIO_URL } from "@/lib/config";
import { notasVisibles, propiasVisibles } from "@/lib/propias";
import { rutaOculta } from "@/lib/ocultas";

export const revalidate = 30;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const c = await contenido();
  const { paginas } = c;
  const fijas = Object.values(paginas).filter((p) => !rutaOculta(c, p.ruta)).map((p) => ({
    url: `${SITIO_URL}${p.ruta}`,
    lastModified: new Date(),
    changeFrequency: (p.ruta === "/" || p.ruta === "/carta/" ? "weekly" : "monthly") as "weekly" | "monthly",
    priority: p.ruta === "/" ? 1 : 0.7,
  }));
  const propias = propiasVisibles(c)
    .filter((p) => !p.ejemplo)
    .map((p) => ({ url: `${SITIO_URL}/${p.slug}/`, lastModified: new Date(), priority: 0.6 }));
  const notas = notasVisibles(c).map((n) => ({ url: `${SITIO_URL}/novedades/${n.slug}/`, lastModified: new Date(n.fecha), priority: 0.5 }));
  return [...fijas, ...propias, ...notas];
}
