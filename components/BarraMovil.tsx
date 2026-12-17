import { contenido } from "@/lib/contenido";
import { waLink } from "@/lib/formato";
import { Reservar } from "./Reservar";
import { MALTA_ACTIVA } from "./Malta";

/** Barra fija abajo en el celular: Reservar, WhatsApp y Cómo llegar. */
export async function BarraMovil({ mensaje = "general" }: { mensaje?: string }) {
  const c = await contenido();
  const { lugar, mensajesWhatsapp } = c;
  const mapa = `https://www.google.com/maps/dir/?api=1&destination=${lugar.geo.lat},${lugar.geo.lng}`;
  return (
    <div className={`barra-movil${MALTA_ACTIVA ? " barra-movil--con-chat" : ""}`} role="region" aria-label="Acciones rápidas">
      <Reservar arriba />
      <a className="boton boton--claro" href={waLink(lugar.whatsapp.numero, mensajesWhatsapp[mensaje] ?? mensajesWhatsapp.general)} data-evento="whatsapp" data-tipo="barra">
        WhatsApp
      </a>
      <a className="boton boton--claro" href={mapa} target="_blank" rel="noopener" data-evento="como_llegar" data-tipo="barra">
        Cómo llegar
      </a>
    </div>
  );
}
