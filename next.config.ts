import type { NextConfig } from "next";
import { redirecciones } from "./content/sitio";

const indexar = process.env.SITIO_INDEXAR === "si";

const config: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          ...(indexar ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async redirects() {
    return redirecciones.map((r) => ({ source: r.desde, destination: r.hacia, statusCode: 301 as const }));
  },
};

export default config;
