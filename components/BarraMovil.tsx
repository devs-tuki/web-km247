import { contenido } from "@/lib/contenido";
import { waLink } from "@/lib/formato";
import { Reservar } from "./Reservar";
import { MALTA_ACTIVA } from "./Malta";

/**
 * Barra fija abajo en el celular: Reservar y Cómo llegar. El WhatsApp es el de Eventos: con Malta
 * prendida (que ocupa la esquina) solo aparece en la página de eventos.
 */
export async function BarraMovil({ mensaje = "general" }: { mensaje?: string }) {
  const c = await contenido();
  const { lugar, mensajesWhatsapp } = c;
  const conWhatsapp = !MALTA_ACTIVA || mensaje === "eventos";
  const mapa = `https://www.google.com/maps/dir/?api=1&destination=${lugar.geo.lat},${lugar.geo.lng}`;
  return (
    <div className={`barra-movil${MALTA_ACTIVA ? " barra-movil--con-chat" : ""}${conWhatsapp ? "" : " barra-movil--dos"}`} role="region" aria-label="Acciones rápidas">
      <Reservar arriba />
      {conWhatsapp && (
        <a className="boton boton--claro" href={waLink(lugar.whatsapp.numero, mensajesWhatsapp[mensaje] ?? mensajesWhatsapp.general)} data-evento="whatsapp" data-tipo="barra">
          WhatsApp
        </a>
      )}
      <a className="boton boton--claro" href={mapa} target="_blank" rel="noopener" data-evento="como_llegar" data-tipo="barra">
        Cómo llegar
      </a>
    </div>
  );
}
