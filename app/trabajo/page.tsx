import { contenido } from "@/lib/contenido";
import { exigirPublicada } from "@/lib/ocultas";
import { metadatos } from "@/lib/seo";
import { schemaMigas } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Acciones } from "@/components/Acciones";

export async function generateMetadata() {
  return metadatos("trabajo");
}

export default async function PaginaTrabajo() {
  const c = await contenido();
  const { paginas, trabajo } = c;
  const p = paginas.trabajo;
  exigirPublicada(p);
  const correo = `mailto:${trabajo.email}?subject=${encodeURIComponent("Postulación KM 24.7")}`;
  const postular = trabajo.formulario ? { href: trabajo.formulario, target: "_blank", rel: "noopener" } : { href: correo };
  return (
    <>
      <JsonLd datos={schemaMigas(c, "trabajo")} />
      <HeroInterior miga={p.menu} antetitulo="Sumate al equipo" titulo={p.h1} foto={p.foto} bajada={trabajo.intro}>
        <div className="acciones">
          <a className="boton boton--ambar" {...postular}>
            Postularme
          </a>
        </div>
      </HeroInterior>
      <section className="seccion">
        <div className="contenedor dos-columnas">
          <div>
            <h2>Búsquedas abiertas</h2>
            {trabajo.busquedasAbiertas.length > 0 ? (
              trabajo.busquedasAbiertas.map((b) => (
                <article key={b.puesto} className="tarjeta" style={{ marginBottom: "1rem" }}>
                  <h3>{b.puesto}</h3>
                  <p>{b.detalle}</p>
                </article>
              ))
            ) : (
              <p>Ahora no tenemos búsquedas publicadas, pero recibimos postulaciones todo el año para estas áreas:</p>
            )}
            <ul className="lista-check">
              {trabajo.areas.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Cómo postularte</h2>
            <p>
              Completá tus datos y contanos en qué área te gustaría trabajar y tu disponibilidad.{" "}
              <a {...postular}>{trabajo.formulario ? "Ir al formulario" : trabajo.email}</a>
            </p>
          </div>
        </div>
      </section>
      <Acciones mensaje="trabajo" />
    </>
  );
}
