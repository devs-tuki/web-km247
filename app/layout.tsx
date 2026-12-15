import type { Metadata, Viewport } from "next";
// PROVISORIO: Public Sans hace de fuente de la marca hasta tener las originales con permiso de uso web.
import "@fontsource-variable/public-sans";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Encabezado } from "@/components/Encabezado";
import { Pie } from "@/components/Pie";
import { AvisoPrueba } from "@/components/AvisoPrueba";
import { Seguimiento } from "@/components/Seguimiento";
import { CerrarMenus } from "@/components/CerrarMenus";
import { BarraScroll } from "@/components/BarraScroll";
import { Malta } from "@/components/Malta";
import { SITIO_URL } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL(SITIO_URL),
};

export const viewport: Viewport = {
  themeColor: "#163d34",
  width: "device-width",
  initialScale: 1,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <body>
        <AvisoPrueba />
        <Encabezado />
        <main id="contenido">{children}</main>
        <Pie />
        <Seguimiento />
        <CerrarMenus />
        <BarraScroll />
        <Malta />
        <Analytics />
      </body>
    </html>
  );
}
