import { contenido } from "@/lib/contenido";
import { metadatos } from "@/lib/seo";
import { schemaMigas } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Revisar } from "@/components/Pendiente";
import { Acciones } from "@/components/Acciones";

export async function generateMetadata() {
  return metadatos("trabajo");
}

export default async function PaginaTrabajo() {
  const c = await contenido();
  const { paginas, trabajo } = c;
  const p = paginas.trabajo;
  const asunto = encodeURIComponent("Postulación KM 24.7");
  return (
    <>
      <JsonLd datos={schemaMigas(c, "trabajo")} />
      <HeroInterior miga={p.menu} antetitulo="Sumate al equipo" titulo={p.h1} foto={p.foto} bajada={trabajo.intro}>
        <div className="acciones">
          <a className="boton boton--ambar" href={`mailto:${trabajo.email}?subject=${asunto}`}>
            Mandar mi CV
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
              <p>Ahora no tenemos búsquedas publicadas, pero recibimos CV todo el año para estas áreas:</p>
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
              Mandá tu CV a <a href={`mailto:${trabajo.email}?subject=${asunto}`}>{trabajo.email}</a> y contanos en qué área te
              gustaría trabajar y tu disponibilidad para la temporada.
            </p>
            <Revisar>
              en la etapa 2 la postulación pasa a un formulario del sitio que carga el pedido en el CRM de 24/7. Confirmar el
              mail de RR. HH.
            </Revisar>
          </div>
        </div>
      </section>
      <Acciones mensaje="trabajo" />
    </>
  );
}
