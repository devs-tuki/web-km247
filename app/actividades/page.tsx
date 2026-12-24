import { contenido } from "@/lib/contenido";
import { exigirPublicada } from "@/lib/ocultas";
import { Foto } from "@/components/Foto";
import { metadatos } from "@/lib/seo";
import { schemaActividades, schemaMigas } from "@/lib/schema";
import { pesos, vigente } from "@/lib/formato";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Acciones } from "@/components/Acciones";

export async function generateMetadata() {
  return metadatos("actividades");
}

const CATEGORIAS = { bici: "E-bike", navegacion: "Navegación", escalada: "Escalada", combinada: "Combinada" } as const;

export default async function PaginaActividades() {
  const c = await contenido();
  const { actividadesComun, experiencias, paginas } = c;
  const p = paginas.actividades;
  exigirPublicada(p);
  const lista = experiencias.filter((e) => vigente(e));
  return (
    <>
      <JsonLd datos={schemaActividades(c)} />
      <JsonLd datos={schemaMigas(c, "actividades")} />
      <HeroInterior
        miga={p.menu}
        antetitulo={`${actividadesComun.prestador}`}
        titulo={p.h1} foto={p.foto}
        bajada="Salidas con guía desde el parador: en bicicleta eléctrica por el Circuito Chico, navegando el Lago Moreno, en la palestra, o combinando todo en un día."
      >
        <ul className="hero__datos" style={{ marginTop: "1.25rem" }}>
          <li>{actividadesComun.temporada}</li>
          <li>Acceso al predio incluido con compra anticipada</li>
        </ul>
      </HeroInterior>

      <section className="seccion">
        <div className="contenedor">
          <div className="grilla" style={{ gap: "1.75rem" }}>
            {lista.map((e) => (
              <article key={e.id} id={e.id} className="experiencia">
                <div className="experiencia__cabeza">
                  <Foto foto={e.foto} />
                  <p style={{ margin: "0 0 0.5rem" }}>
                    <span className="etiqueta">{CATEGORIAS[e.categoria]}</span>
                    {e.destacada && <span className="etiqueta etiqueta--ambar">Destacada</span>}
                  </p>
                  <h2 style={{ fontSize: "1.75rem" }}>{e.nombre}</h2>
                  <p style={{ margin: 0 }}>{e.resumen}</p>
                </div>
                <div className="experiencia__cuerpo dos-columnas">
                  <div>
                    <p>{e.descripcion}</p>
                    <h3>Incluye</h3>
                    <ul className="lista-check">
                      {e.incluye.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                    <details className="desplegable">
                      <summary>Requisitos, qué llevar y clima</summary>
                      <dl className="datos">
                        <dt>Requisitos</dt>
                        <dd>{e.requisitos}</dd>
                        <dt>Qué llevar</dt>
                        <dd>{e.llevar}</dd>
                        <dt>Clima</dt>
                        <dd>{e.clima}</dd>
                        <dt>No incluye</dt>
                        <dd>{e.noIncluye.join(", ")}.</dd>
                      </dl>
                    </details>
                  </div>
                  <div>
                    <p className="precio">
                      {pesos(e.precioAdulto)} <small>por persona</small>
                    </p>
                    <p style={{ color: "var(--gris)" }}>
                      {e.precioMenor ? `Menores ${e.precioMenor.edades}: ${pesos(e.precioMenor.precio)}. ` : ""}
                      {e.infantes}
                    </p>
                    <dl className="datos">
                      <dt>Duración</dt>
                      <dd>{e.duracion}</dd>
                      <dt>Días</dt>
                      <dd>{e.dias}</dd>
                      <dt>Lugares</dt>
                      <dd>Hasta {e.cupo} {e.categoria === "escalada" ? "a la vez" : "por salida"}</dd>
                    </dl>
                    {e.horarios.length > 0 && (
                      <>
                        <p style={{ margin: "1rem 0 0", fontWeight: 700 }}>Salidas</p>
                        <ul className="horarios-chips">
                          {e.horarios.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </>
                    )}
                    {e.linkCompra ? (
                      <a className="boton boton--ambar" style={{ marginTop: "1rem" }} href={e.linkCompra} target="_blank" rel="noopener" data-evento="reservar" data-tipo="actividad">
                        Ver fechas y reservar
                      </a>
                    ) : (
                      <p>
                        <strong>Se suma al reservar una mesa o se compra en el predio,</strong> en Informes o en la zona Aventura.
                      </p>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="seccion seccion--crema">
        <div className="contenedor">
          <h2>Antes de salir</h2>
          <dl className="datos">
            <dt>Punto de encuentro</dt>
            <dd>{actividadesComun.encuentro}</dd>
            <dt>Cancelación</dt>
            <dd>{actividadesComun.cancelacion}</dd>
            {actividadesComun.idiomas && (
              <>
                <dt>Idiomas</dt>
                <dd>{actividadesComun.idiomas}</dd>
              </>
            )}
            <dt>No incluye</dt>
            <dd>{actividadesComun.noIncluye}</dd>
          </dl>
        </div>
      </section>
      <Acciones mensaje="actividades" />
    </>
  );
}
