import { BarraMovil } from "./BarraMovil";
import { WhatsAppFlotante } from "./WhatsAppFlotante";

export function Acciones({ mensaje = "general" }: { mensaje?: string }) {
  return (
    <>
      <BarraMovil mensaje={mensaje} />
      <WhatsAppFlotante mensaje={mensaje} />
    </>
  );
}
