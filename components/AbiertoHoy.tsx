"use client";
import { useEffect, useState } from "react";
import type { Temporada } from "@/content/tipos";

const ZONA = "America/Argentina/Buenos_Aires";

function ahoraEnBariloche() {
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hour12: false,
  }).formatToParts(new Date());
  const v = (t: string) => partes.find((p) => p.type === t)?.value ?? "";
  const dias = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return { mmdd: `${v("month")}-${v("day")}`, hhmm: `${v("hour")}:${v("minute")}`, dia: dias.indexOf(v("weekday")) };
}

function temporadaDe(temporadas: Temporada[], mmdd: string) {
  return temporadas.find((t) =>
    t.desde <= t.hasta ? mmdd >= t.desde && mmdd <= t.hasta : mmdd >= t.desde || mmdd <= t.hasta,
  );
}

/** "Abierto hoy de X a Y". Se calcula en el navegador con la hora de Bariloche. */
export function AbiertoHoy({ horarios, sinDato }: { horarios: Temporada[] | null; sinDato: React.ReactNode }) {
  const [texto, setTexto] = useState<string | null>(null);
  useEffect(() => {
    if (!horarios) return;
    const a = ahoraEnBariloche();
    const t = temporadaDe(horarios, a.mmdd);
    const hoy = t?.dias.find((d) => d.dia === a.dia);
    if (!hoy) return setTexto("Hoy cerrado");
    const abierto = a.hhmm >= hoy.abre && a.hhmm < hoy.cierra;
    setTexto(`${abierto ? "Abierto ahora" : "Hoy"} de ${hoy.abre} a ${hoy.cierra}`);
  }, [horarios]);
  if (!horarios) return <>{sinDato}</>;
  return <span>{texto ?? "Horarios del día"}</span>;
}
