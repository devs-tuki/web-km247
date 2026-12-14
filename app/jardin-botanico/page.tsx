import { jardin, paginas } from "@/content/sitio";
import { metadatos } from "@/lib/seo";
import { schemaJardin, schemaMigas } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Revisar } from "@/components/Pendiente";
import { Acciones } from "@/components/Acciones";
import { ListaNotas } from "@/components/ListaNotas";
import { notasVisibles } from "@/lib/propias";
import Link from "next/link";

export const metadata = metadatos("jardin");

export default function PaginaJardin() {
  const p = paginas.jardin;
  return (
    <>
      <JsonLd datos={schemaJardin()} />
      <JsonLd datos={schemaMigas("jardin")} />
      <HeroInterior miga={p.menu} antetitulo="Bosque andinopatagónico" titulo={p.h1} bajada={jardin.mision}>
        <div className="acciones">
          <a className="boton boton--borde" href={jardin.video} target="_blank" rel="noopener">
            Ver el video
          </a>
        </div>
      </HeroInterior>

      <section className="seccion">
        <div className="contenedor">
          <div className="credencial">
            <p style={{ margin: 0 }}>
              <strong>Somos jardín botánico.</strong> {jardin.credencial}
            </p>
          </div>
        </div>
      </section>

      <section className="seccion seccion--crema" aria-labelledby="t-plantas">
        <div className="contenedor">
          <p className="antetitulo">Nuestras plantas</p>
          <h2 id="t-plantas">Especies nativas que podés ver en el jardín</h2>
          <div className="grilla grilla--3" style={{ marginTop: "1.5rem" }}>
            {jardin.plantas.map((pl) => (
              <article key={pl.cientifico} className="planta">
                <h3>{pl.comun}</h3>
                <p className="planta__cientifico">{pl.cientifico}</p>
                <p>{pl.descripcion}</p>
                {pl.revisar && <Revisar>descripción nueva, que la revise el equipo del Jardín.</Revisar>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="seccion" aria-labelledby="t-proyectos">
        <div className="contenedor">
          <p className="antetitulo">Investigación y conservación</p>
          <h2 id="t-proyectos">Proyectos</h2>
          <div className="grilla grilla--2" style={{ marginTop: "1.5rem" }}>
            {jardin.proyectos.map((pr) => (
              <article key={pr.nombre} className="tarjeta">
                <h3>{pr.nombre}</h3>
                {pr.texto.map((t) => (
                  <p key={t}>{t}</p>
                ))}
                {pr.equipo && <p style={{ color: "var(--gris)", fontSize: "0.95rem" }}>{pr.equipo}</p>}
              </article>
            ))}
          </div>
          <p style={{ marginTop: "1.5rem", color: "var(--gris)" }}>{jardin.vivero}</p>
        </div>
      </section>

      {notasVisibles().some((n) => n.categoria === "jardin") && (
        <section className="seccion seccion--crema" aria-labelledby="t-novedades">
          <div className="contenedor">
            <p className="antetitulo">Novedades</p>
            <h2 id="t-novedades">Lo último del Jardín</h2>
            <ListaNotas lista={notasVisibles().filter((n) => n.categoria === "jardin").slice(0, 3)} />
            <p style={{ marginTop: "1.5rem" }}>
              <Link href="/novedades/">Ver todas las novedades →</Link>
            </p>
          </div>
        </section>
      )}

      <section className="seccion seccion--bosque">
        <div className="contenedor">
          <h2>Contacto del Jardín</h2>
          <p>
            Para visitas de escuelas, investigadores o propuestas de trabajo conjunto, escribinos a{" "}
            <a href={`mailto:${jardin.email}`}>{jardin.email}</a>.
          </p>
        </div>
      </section>
      <Acciones />
    </>
  );
}
