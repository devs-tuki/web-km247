import Link from "next/link";
import { contenido } from "@/lib/contenido";
import { Foto } from "@/components/Foto";
import { metadatos } from "@/lib/seo";
import { schemaMigas, schemaTour } from "@/lib/schema";
import { vigente } from "@/lib/formato";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Pendiente, Revisar } from "@/components/Pendiente";
import { Acciones } from "@/components/Acciones";

export async function generateMetadata() {
  return metadatos("tour");
}

export default async function PaginaTour() {
  const c = await contenido();
  const { paginas, reservas, tour } = c;
  const p = paginas.tour;
  const formatos = tour.formatos.filter((f) => vigente(f));
  return (
    <>
      <JsonLd datos={schemaTour(c)} />
      <JsonLd datos={schemaMigas(c, "tour")} />
      <HeroInterior miga={p.menu} antetitulo="La cervecería del km 24,7" titulo={p.h1} foto={p.foto} bajada={tour.intro}>
        <div className="acciones">
          <a className="boton boton--ambar" href={reservas.tour.href} target="_blank" rel="noopener" data-evento="reservar" data-tipo="tour">
            Reservar el tour
          </a>
        </div>
      </HeroInterior>

      <section className="seccion">
        <div className="contenedor">
          <h2>Elegí cómo hacerlo</h2>
          <div className="grilla grilla--3">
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
          <Revisar>
            la carta nombra la &quot;Visita a fábrica&quot; con precio; la web vieja nombra dos formatos, maridaje y cata, sin
            precio. Confirmar formatos, precios, duración, horarios, cupo e idiomas.
          </Revisar>
          <dl className="datos" style={{ marginTop: "2rem" }}>
            <dt>Idiomas</dt>
            <dd>{tour.idiomas ?? <Pendiente />}</dd>
            <dt>Cupo</dt>
            <dd>{tour.cupo ?? <Pendiente />}</dd>
          </dl>
        </div>
      </section>

      <section className="seccion seccion--crema">
        <div className="contenedor dos-columnas">
          <div>
            <h2>Después del tour</h2>
            <p>
              Quedate a comer en el Salón principal o pedí en el Jardín Cervecero. Si querés seguir probando, la degustación a
              la mesa trae tres medias pintas de variedades especiales.
            </p>
            <div className="acciones">
              <Link className="boton boton--bosque" href="/carta/">
                Ver la carta
              </Link>
              <Link className="boton boton--borde" href="/actividades/">
                Sumar una actividad
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Acciones mensaje="tour" />
    </>
  );
}
