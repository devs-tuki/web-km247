"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Cierra los menús desplegables al navegar, al tocar afuera o con Escape. */
export function CerrarMenus() {
  const ruta = usePathname();
  useEffect(() => {
    document.querySelectorAll("details[open].reservar, details[open].nav-movil").forEach((d) => d.removeAttribute("open"));
  }, [ruta]);
  useEffect(() => {
    const cerrar = (excepto?: Element | null) =>
      document.querySelectorAll("details[open].reservar, details[open].nav-movil").forEach((d) => {
        if (d !== excepto) d.removeAttribute("open");
      });
    const clic = (e: MouseEvent) => cerrar((e.target as HTMLElement).closest("details"));
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && cerrar();
    document.addEventListener("click", clic);
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("click", clic);
      document.removeEventListener("keydown", tecla);
    };
  }, []);
  return null;
}
