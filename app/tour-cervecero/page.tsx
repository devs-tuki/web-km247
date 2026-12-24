import Link from "next/link";
import { contenido } from "@/lib/contenido";
import { exigirPublicada, rutaOculta } from "@/lib/ocultas";
import { Foto } from "@/components/Foto";
import { metadatos } from "@/lib/seo";
import { schemaMigas, schemaTour } from "@/lib/schema";
import { vigente } from "@/lib/formato";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Pendiente } from "@/components/Pendiente";
import { Acciones } from "@/components/Acciones";

export async function generateMetadata() {
  return metadatos("tour");
}

export default async function PaginaTour() {
  const c = await contenido();
  const { paginas, tour } = c;
  const p = paginas.tour;
  exigirPublicada(p);
  const formatos = tour.formatos.filter((f) => vigente(f));
  return (
    <>
      <JsonLd datos={schemaTour(c)} />
      <JsonLd datos={schemaMigas(c, "tour")} />
      <HeroInterior miga={p.menu} antetitulo="La cervecería del km 24,7" titulo={p.h1} foto={p.foto} bajada={tour.intro}>
        <div className="acciones">
          <a className="boton boton--ambar" href="https://www.wokiapp.com/reservas/patagonia/experiencias" target="_blank" rel="noopener" data-evento="reservar" data-tipo="tour">
            Reservar la visita
          </a>
        </div>
      </HeroInterior>

      <section className="seccion">
        <div className="contenedor">
          <h2>Elegí cómo hacerlo</h2>
          <div className="grilla grilla--2">
            {formatos.map((f) => (
              <article key={f.id} className="tarjeta">
                <Foto foto={f.foto} />
                <h3>{f.nombre}</h3>
                <p>{f.descripcion}</p>
                <dl className="datos" style={{ marginBottom: "1rem" }}>
                  <dt>Incluye</dt>
                  <dd>{f.incluye ?? <Pendiente />}</dd>
                  <dt>Duración</dt>
                  <dd>{f.duracion ?? <Pendiente />}</dd>
                  <dt>Horarios</dt>
                  <dd>{f.horarios ?? <Pendiente />}</dd>
                </dl>
                <p className="precio" style={{ marginTop: "auto" }}>
                  {f.precio ?? <Pendiente que="Precio" />}
                </p>
              </article>
            ))}
          </div>
          {(tour.idiomas || tour.cupo) && (
            <dl className="datos" style={{ marginTop: "2rem" }}>
              {tour.idiomas && (
                <>
                  <dt>Idiomas</dt>
                  <dd>{tour.idiomas}</dd>
                </>
              )}
              {tour.cupo && (
                <>
                  <dt>Cupo</dt>
                  <dd>{tour.cupo}</dd>
                </>
              )}
            </dl>
          )}
        </div>
      </section>

      <section className="seccion seccion--crema">
        <div className="contenedor dos-columnas">
          <div>
            <h2>Después del tour</h2>
            <p>
              Quedate a comer en el Salón principal o retirá algo en la Carpa o el Beer Garden. Si querés seguir probando, la degustación a
              la mesa trae tres medias pintas de variedades especiales.
            </p>
            <div className="acciones">
              {!rutaOculta(c, "/carta/") && (
                <Link className="boton boton--bosque" href="/carta/">
                  Ver la carta
                </Link>
              )}
              {!rutaOculta(c, "/actividades/") && (
                <Link className="boton boton--borde" href="/actividades/">
                  Sumar una actividad
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
      <Acciones mensaje="tour" />
    </>
  );
}
