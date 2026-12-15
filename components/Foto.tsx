import type { Foto as DatosFoto } from "@/content/tipos";
import { srcFoto } from "@/lib/formato";

/** Una foto que carga la cuenta en el backoffice. Sin foto, no ocupa lugar. */
export function Foto({ foto, clase = "foto-tarjeta" }: { foto?: DatosFoto | null; clase?: string }) {
  if (!foto) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={clase} src={srcFoto(foto.src)} alt={foto.alt} loading="lazy" decoding="async" />;
}
