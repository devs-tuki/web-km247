import type { mensajesWhatsapp } from "@/content/sitio";
import { BarraMovil } from "./BarraMovil";
import { WhatsAppFlotante } from "./WhatsAppFlotante";

export function Acciones({ mensaje = "general" }: { mensaje?: keyof typeof mensajesWhatsapp }) {
  return (
    <>
      <BarraMovil mensaje={mensaje} />
      <WhatsAppFlotante mensaje={mensaje} />
    </>
  );
}
