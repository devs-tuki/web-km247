import type { MetadataRoute } from "next";
import { INDEXAR, SITIO_URL } from "@/lib/config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (!INDEXAR) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${SITIO_URL}/sitemap.xml` };
}
