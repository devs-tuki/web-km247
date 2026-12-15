// Malta, el agente de KM 24.7, en todas las páginas: el widget web de Tuki (§42 del protocolo).
// Se prende con TUKI_WIDGET_KEY (la clave pública pk_ del widget; no es secreta). El script sale
// del mismo protocolo que el contenido (TUKI_SITE_API), salvo que TUKI_WIDGET_SRC diga otro.
const CLAVE = process.env.TUKI_WIDGET_KEY || "";

function origenWidget(): string {
  if (process.env.TUKI_WIDGET_SRC) return process.env.TUKI_WIDGET_SRC;
  try {
    return process.env.TUKI_SITE_API ? `${new URL(process.env.TUKI_SITE_API).origin}/widget/v1.js` : "";
  } catch {
    return "";
  }
}

const SRC = origenWidget();
export const MALTA_ACTIVA = /^pk_[A-Za-z0-9_-]{8,80}$/.test(CLAVE) && SRC.startsWith("https://");

export function Malta() {
  if (!MALTA_ACTIVA) return null;
  return <script src={SRC} data-key={CLAVE} async />;
}
