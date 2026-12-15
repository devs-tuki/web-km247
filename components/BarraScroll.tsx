"use client";
import { useEffect } from "react";

/**
 * La barra de arriba como en el sitio actual: sobre el verde al cargar y blanca al scrollear.
 * Deja el estado en <html data-barra="arriba|abajo">; el aspecto está en globals.css.
 */
export function BarraScroll() {
  useEffect(() => {
    const raiz = document.documentElement;
    let pedido = 0;
    const medir = () => {
      pedido = 0;
      const estado = window.scrollY > 24 ? "abajo" : "arriba";
      if (raiz.dataset.barra !== estado) raiz.dataset.barra = estado;
    };
    const alScrollear = () => {
      if (!pedido) pedido = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener("scroll", alScrollear, { passive: true });
    return () => {
      window.removeEventListener("scroll", alScrollear);
      if (pedido) cancelAnimationFrame(pedido);
    };
  }, []);
  return null;
}
