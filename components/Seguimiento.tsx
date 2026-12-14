"use client";
import { useEffect } from "react";
import { track } from "@vercel/analytics";

/** Registra los clics en Reservar (por tipo), WhatsApp y Cómo llegar. */
export function Seguimiento() {
  useEffect(() => {
    const alClic = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-evento]");
      if (!el) return;
      const evento = el.dataset.evento!;
      const tipo = el.dataset.tipo;
      try {
        track(evento, { tipo: tipo ?? "", pagina: location.pathname });
      } catch {
        /* sin analítica no se rompe nada */
      }
    };
    document.addEventListener("click", alClic);
    return () => document.removeEventListener("click", alClic);
  }, []);
  return null;
}
