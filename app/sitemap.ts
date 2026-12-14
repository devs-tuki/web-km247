import type { MetadataRoute } from "next";
import { paginas } from "@/content/sitio";
import { SITIO_URL } from "@/lib/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(paginas).map((p) => ({
    url: `${SITIO_URL}${p.ruta}`,
    lastModified: new Date(),
    changeFrequency: p.ruta === "/" || p.ruta === "/carta/" ? "weekly" : "monthly",
    priority: p.ruta === "/" ? 1 : 0.7,
  }));
}
