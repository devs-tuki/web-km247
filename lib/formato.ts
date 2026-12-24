export const pesos = (n: number) => "$" + n.toLocaleString("es-AR");

export function waLink(numero: string, mensaje: string) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}

export function telVisible(numeroE164SinMas: string) {
  // 5492944687582 -> +54 9 294 468-7582
  const m = numeroE164SinMas.match(/^549(\d{3})(\d{3})(\d{4})$/);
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

/** La medianoche se guarda como 24:00 y se muestra 00:00. */
export const horaVisible = (h: string) => (h === "24:00" ? "00:00" : h);

export const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

/** Dirección de una foto de la cuenta, ya con la barra final (el sitio usa trailingSlash: así no hay redirección). */
export function srcFoto(src: string): string {
  return src.startsWith("/fotos/") && !src.endsWith("/") ? `${src}/` : src;
}

/**
 * Los horarios de una temporada en pocas palabras: los días seguidos con el mismo horario van
 * juntos ("todos los días de 12:00 a 23:30", "domingo a jueves de 12:00 a 22:00").
 * Los días que no figuran están cerrados.
 */
export function resumenHorarios(dias: { dia: number; abre: string; cierra: string }[]): string {
  const porDia = new Map<number, string[]>();
  for (const d of dias) porDia.set(d.dia, [...(porDia.get(d.dia) ?? []), `${d.abre} a ${horaVisible(d.cierra)}`]);
  const horario = (dia: number) => (porDia.get(dia) ?? []).join(" y ");
  const orden = [0, 1, 2, 3, 4, 5, 6];
  if (orden.every((d) => horario(d) && horario(d) === horario(0))) return `todos los días de ${horario(0)}`;
  const grupos: { desde: number; hasta: number; h: string }[] = [];
  for (const d of orden) {
    const h = horario(d);
    if (!h) continue;
    const ultimo = grupos[grupos.length - 1];
    if (ultimo && ultimo.h === h && ultimo.hasta === d - 1) ultimo.hasta = d;
    else grupos.push({ desde: d, hasta: d, h });
  }
  return grupos
    .map((g) => {
      const dias =
        g.desde === g.hasta
          ? DIAS[g.desde]
          : `${DIAS[g.desde]} ${g.hasta === g.desde + 1 ? "y" : "a"} ${DIAS[g.hasta]}`;
      return `${dias} de ${g.h}`;
    })
    .join("; ");
}
