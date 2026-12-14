import Link from "next/link";
import type { Nota } from "@/content/tipos";

const CATEGORIA = { jardin: "Jardín Botánico", cerveceria: "Cervecería", parador: "Parador" } as const;

export function ListaNotas({ lista }: { lista: Nota[] }) {
  return (
    <div className="grilla grilla--3">
      {lista.map((n) => (
        <Link key={n.slug} href={`/novedades/${n.slug}/`} className="tarjeta tarjeta--enlace">
          <p className="icono-km">
            {CATEGORIA[n.categoria]} · {n.fechaTexto}
          </p>
          <h3>{n.titulo}</h3>
          <p>{n.resumen}</p>
          <span className="tarjeta__mas">Leer →</span>
        </Link>
      ))}
    </div>
  );
}

