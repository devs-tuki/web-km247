"use client";
import { useEffect, useRef, useState } from "react";

interface Widget {
  open: () => void;
}
const ESPERA_CHAT = 6000;
const ESPERA_SALUDO = 3000;

async function esperar<T>(buscar: () => T | null | undefined, tope: number): Promise<T | null> {
  const fin = Date.now() + tope;
  for (;;) {
    const x = buscar();
    if (x) return x;
    if (Date.now() > fin) return null;
    await new Promise((r) => setTimeout(r, 60));
  }
}

const chat = () => document.querySelector("[data-tuki-widget]")?.shadowRoot;

/**
 * Abre el chat de Malta y manda la pregunta. El widget todavía no tiene una función para eso:
 * se escribe en su caja de texto y se envía. Si Malta está contestando otra cosa, la pregunta
 * queda escrita en la caja para mandarla a mano. Devuelve false si el chat no cargó.
 */
async function preguntar(texto: string): Promise<boolean> {
  const raiz = await esperar(chat, ESPERA_CHAT);
  if (!raiz) return false;
  (window as unknown as { TukiWidget: Widget }).TukiWidget.open();
  if (!texto) return true;
  // Primero el saludo o la charla anterior: si no, la pregunta quedaría arriba de los mensajes viejos.
  await esperar(() => raiz.querySelector(".log .msg"), ESPERA_SALUDO);
  const caja = raiz.querySelector<HTMLTextAreaElement>(".form textarea");
  if (!caja) return true;
  caja.value = texto;
  caja.dispatchEvent(new Event("input", { bubbles: true }));
  caja.form?.requestSubmit();
  return true;
}

/** Las preguntas de un cartel con QR. Sin chat (o sin JavaScript) van por WhatsApp. */
export function PreguntasMalta({ punto, preguntas }: { punto: string; preguntas: { texto: string; whatsapp: string }[] }) {
  const [abriendo, setAbriendo] = useState<string | null>(null);
  const ocupado = useRef(false);
  useEffect(() => {
    // Volver con "atrás" desde WhatsApp puede restaurar la página con el botón todavía en espera.
    const alVolver = () => {
      ocupado.current = false;
      setAbriendo(null);
    };
    window.addEventListener("pageshow", alVolver);
    return () => window.removeEventListener("pageshow", alVolver);
  }, []);

  return (
    <ul className="qr-preguntas" aria-label="Preguntas para Malta">
      {preguntas.map((p) => (
        <li key={p.texto}>
          <a
            className="qr-preguntas__boton"
            href={p.whatsapp}
            aria-busy={abriendo === p.texto}
            data-evento="qr_pregunta"
            data-tipo={`${punto}: ${p.texto}`}
            onClick={async (e) => {
              e.preventDefault();
              if (ocupado.current) return;
              ocupado.current = true;
              setAbriendo(p.texto);
              const abierto = await preguntar(p.texto);
              ocupado.current = false;
              setAbriendo(null);
              if (!abierto) location.href = p.whatsapp;
            }}
          >
            <span>{abriendo === p.texto ? "Abriendo el chat…" : p.texto}</span>
            <span aria-hidden="true">›</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
