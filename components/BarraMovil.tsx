import { lugar, mensajesWhatsapp } from "@/content/sitio";
import { waLink } from "@/lib/formato";
import { Reservar } from "./Reservar";

/** Barra fija abajo en el celular: Reservar, WhatsApp y Cómo llegar. */
export function BarraMovil({ mensaje = "general" }: { mensaje?: keyof typeof mensajesWhatsapp }) {
  const mapa = `https://www.google.com/maps/dir/?api=1&destination=${lugar.geo.lat},${lugar.geo.lng}`;
  return (
    <div className="barra-movil" role="region" aria-label="Acciones rápidas">
      <Reservar arriba />
      <a className="boton boton--claro" href={waLink(lugar.whatsapp.numero, mensajesWhatsapp[mensaje])} data-evento="whatsapp" data-tipo="barra">
        WhatsApp
      </a>
      <a className="boton boton--claro" href={mapa} target="_blank" rel="noopener" data-evento="como_llegar" data-tipo="barra">
        Cómo llegar
      </a>
    </div>
  );
}
