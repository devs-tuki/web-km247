export const pesos = (n: number) => "$" + n.toLocaleString("es-AR");

export function waLink(numero: string, mensaje: string) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}

export function telVisible(numeroE164SinMas: string) {
  // 5492944687582 -> +54 9 294 468-7582
  const m = numeroE164SinMas.match(/^549(\d{3,4})(\d{2,3})(\d{4})$/);
  if (!m) return "+" + numeroE164SinMas;
  return `+54 9 ${m[1]} ${m[2]}-${m[3]}`;
}

export function vigente(item: { publicado: boolean; desde?: string; hasta?: string }, hoy = new Date()) {
  if (!item.publicado) return false;
  const d = hoy.toISOString().slice(0, 10);
  if (item.desde && d < item.desde) return false;
  if (item.hasta && d > item.hasta) return false;
  return true;
}

export const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

/** Dirección de una foto de la cuenta, ya con la barra final (el sitio usa trailingSlash: así no hay redirección). */
export function srcFoto(src: string): string {
  return src.startsWith("/fotos/") && !src.endsWith("/") ? `${src}/` : src;
}
