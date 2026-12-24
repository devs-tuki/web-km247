import { contenido } from "@/lib/contenido";
import { exigirPublicada } from "@/lib/ocultas";
import { metadatos } from "@/lib/seo";
import { schemaMigas } from "@/lib/schema";
import { waLink } from "@/lib/formato";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Acciones } from "@/components/Acciones";

export async function generateMetadata() {
  return metadatos("eventos");
}

export default async function PaginaEventos() {
  const c = await contenido();
  const { eventos, lugar, mensajesWhatsapp, paginas } = c;
  const p = paginas.eventos;
  exigirPublicada(p);
  const wa = waLink(lugar.whatsapp.numero, mensajesWhatsapp.eventos);
  return (
    <>
      <JsonLd datos={schemaMigas(c, "eventos")} />
      <HeroInterior miga={p.menu} antetitulo="Propuestas a medida" titulo={p.h1} foto={p.foto} bajada={eventos.intro}>
        <div className="acciones">
          <a className="boton boton--ambar" href={wa} data-evento="whatsapp" data-tipo="eventos">
            Pedir una propuesta
          </a>
        </div>
      </HeroInterior>
      <section className="seccion">
        <div className="contenedor dos-columnas">
          <div>
            <h2>Para qué tipo de evento</h2>
            <ul className="lista-check">
              {eventos.tipos.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            {(eventos.capacidad || eventos.incluye) && (
              <dl className="datos" style={{ marginTop: "1.5rem" }}>
                {eventos.capacidad && (
                  <>
                    <dt>Capacidad</dt>
                    <dd>{eventos.capacidad}</dd>
                  </>
                )}
                {eventos.incluye && (
                  <>
                    <dt>Qué incluye</dt>
                    <dd>{eventos.incluye}</dd>
                  </>
                )}
              </dl>
            )}
          </div>
          <div>
            <h2>Cómo pedirla</h2>
            <ol className="pasos">
              {eventos.pasos.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
            <a className="boton boton--bosque" href={wa} data-evento="whatsapp" data-tipo="eventos">
              Escribinos por WhatsApp
            </a>
          </div>
        </div>
      </section>
      <Acciones mensaje="eventos" />
    </>
  );
}
