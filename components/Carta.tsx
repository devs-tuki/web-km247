"use client";
import { useState } from "react";
import type { SeccionCarta } from "@/content/tipos";
import { srcFoto } from "@/lib/formato";

const FILTROS = [
  { id: "gluten", texto: "Sin gluten" },
  { id: "leche", texto: "Sin leche" },
  { id: "huevo", texto: "Sin huevo" },
  { id: "pescado", texto: "Sin pescado" },
  { id: "frutos secos", texto: "Sin frutos secos ni maní" },
];

export function Carta({ secciones, pendiente }: { secciones: SeccionCarta[]; pendiente: boolean }) {
  const [sin, setSin] = useState<string[]>([]);
  const alternar = (id: string) => setSin((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const pasa = (alergenos?: string[] | null) => {
    if (sin.length === 0) return true;
    if (!alergenos) return false; // sin dato: no se muestra con filtro
    return !sin.some((a) => alergenos.includes(a) || (a === "frutos secos" && alergenos.includes("maní")));
  };

  const hayAlergenos = secciones.some((s) => s.items.some((i) => i.publicado && i.alergenos && i.alergenos.length > 0));

  return (
    <>
      <div className="carta-filtros">
        <div className="contenedor">
          <div className="carta-filtros__fila" aria-label="Secciones de la carta">
            {secciones.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.nombre}
              </a>
            ))}
          </div>
          {hayAlergenos && (
          <div className="carta-filtros__fila" role="group" aria-label="Filtrar por alérgenos" style={{ marginTop: "0.5rem" }}>
            {FILTROS.map((f) => (
              <button key={f.id} type="button" className="chip" aria-pressed={sin.includes(f.id)} onClick={() => alternar(f.id)}>
                {f.texto}
              </button>
            ))}
          </div>
          )}
        </div>
      </div>
      <div className="contenedor">
        {sin.length > 0 && (
          <p className="revisar" role="status" style={{ background: "#ecfdf5", borderColor: "#2a6149", color: "#14532d" }}>
            Mostramos los platos que no tienen {sin.join(", ")} entre sus ingredientes. Igual pueden tener trazas: avisale al
            personal antes de pedir.
            {sin.includes("gluten") && " Si sos celíaco, pedí del menú sin TACC: son productos certificados que llegan cerrados."}
          </p>
        )}
        {secciones.map((s) => {
          const visibles = s.items.filter((i) => i.publicado);
          return (
            <details key={s.id} id={s.id} className="carta-seccion" open>
              <summary>
                <h2>{s.nombre}</h2>
              </summary>
              {s.intro && <p className="carta-item__detalle">{s.intro}</p>}
              <ul className="carta-items">
                {visibles.map((i, n) => (
                  <li key={`${s.id}-${n}`} className="carta-item" hidden={!pasa(i.alergenos)}>
                    {i.foto && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img className="carta-item__foto" src={srcFoto(i.foto.src)} alt={i.foto.alt} loading="lazy" decoding="async" />
                    )}
                    <div className="carta-item__fila">
                      <span className="carta-item__nombre">
                        {i.nombre}
                        {i.sinTacc && (
                          <>
                            {" "}
                            <span className="etiqueta">Sin TACC</span>
                          </>
                        )}
                      </span>
                      <span className="carta-item__precio">
                        {i.precio ?? (pendiente ? <span className="pendiente">precio a confirmar</span> : "Consultá")}
                      </span>
                    </div>
                    {i.detalle && <p className="carta-item__detalle">{i.detalle}</p>}
                    {i.alergenos && i.alergenos.length > 0 && (
                      <p className="carta-item__alergenos">Contiene: {i.alergenos.join(", ")}.</p>
                    )}
                  </li>
                ))}
              </ul>
            </details>
          );
        })}
      </div>
    </>
  );
}
