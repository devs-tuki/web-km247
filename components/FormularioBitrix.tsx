"use client";

import { useEffect, useRef } from "react";
import type { FormularioDeBitrix } from "@/content/tipos";

// Solo los servidores de Bitrix24, aunque el protocolo ya lo haya controlado: es código de otro en nuestra página.
const CARGADOR = /^https:\/\/cdn\.bitrix24\.(?:com|es|eu|com\.br|site|de|fr|it|pl)\/b\d{1,12}\/crm\/form\/loader_\d{1,7}\.js$/;

/**
 * Un formulario del CRM de Bitrix24 dentro de la página. Es el mismo código que da Bitrix
 * ("inline"), escrito por el sitio: el cargador busca la marca data-b24-form y dibuja ahí.
 */
export function FormularioBitrix({ loader, id, sec }: FormularioDeBitrix) {
  const lugar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const caja = lugar.current;
    if (!caja || !CARGADOR.test(loader) || !/^[a-z0-9]{4,16}$/.test(sec)) return;
    // El mismo código que da Bitrix, con los datos ya controlados: el cargador reemplaza esta marca.
    const marca = document.createElement("script");
    marca.setAttribute("data-b24-form", `inline/${Number(id)}/${sec}`);
    marca.setAttribute("data-skip-moving", "true");
    marca.text = `(function(w,d,u){var s=d.createElement('script');s.async=true;s.src=u+'?'+(Date.now()/180000|0);var h=d.getElementsByTagName('script')[0];h.parentNode.insertBefore(s,h);})(window,document,'${loader}');`;
    caja.replaceChildren(marca);
    return () => caja.replaceChildren();
  }, [loader, id, sec]);
  return <div className="bloque__formulario" ref={lugar} />;
}
