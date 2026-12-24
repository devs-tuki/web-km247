import { contenido } from "@/lib/contenido";

/** Botón Reservar con las cuatro entradas. Funciona sin JavaScript (details/summary). */
export async function Reservar({ arriba = false, clase = "" }: { arriba?: boolean; clase?: string }) {
  const c = await contenido();
  const { reservas } = c;
  const opciones = [
    { tipo: "mesa", ...reservas.mesa },
    { tipo: "tour", ...reservas.tour },
    { tipo: "actividad", ...reservas.actividad },
    { tipo: "sin_reserva", texto: "Vení sin reserva", detalle: "Carpa, Beer Garden y Mirador", href: "/#sin-reserva" },
  ];
  return (
    <details className={`reservar ${arriba ? "reservar--arriba" : ""} ${clase}`}>
      <summary className="boton boton--ambar">Reservar</summary>
      <ul className="reservar__menu">
        {opciones.map((o) => {
          const externo = o.href.startsWith("http");
          return (
            <li key={o.tipo}>
              <a
                href={o.href}
                data-evento="reservar"
                data-tipo={o.tipo}
                {...(externo ? { target: "_blank", rel: "noopener" } : {})}
              >
                <strong>{o.texto}</strong>
                <span>{o.detalle}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </details>
  );
}
