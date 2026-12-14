import { paginas, preguntas } from "@/content/sitio";
import { metadatos } from "@/lib/seo";
import { schemaMigas, schemaPreguntas } from "@/lib/schema";
import { VERSION_PRUEBA } from "@/lib/config";
import { vigente } from "@/lib/formato";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Pendiente } from "@/components/Pendiente";
import { Acciones } from "@/components/Acciones";

export const metadata = metadatos("preguntas");

export default function PaginaPreguntas() {
  const p = paginas.preguntas;
  // Sin respuesta, la pregunta solo se ve en la versión de prueba.
  const lista = preguntas.filter((q) => vigente(q) && (q.respuesta || VERSION_PRUEBA));
  return (
    <>
      <JsonLd datos={schemaPreguntas()} />
      <JsonLd datos={schemaMigas("preguntas")} />
      <HeroInterior miga={p.menu} antetitulo="Antes de venir" titulo={p.h1} />
      <section className="seccion">
        <div className="contenedor faq">
          {lista.map((q, i) => (
            <details key={q.pregunta} open={i < 3}>
              <summary>{q.pregunta}</summary>
              <div>{q.respuesta ? <p>{q.respuesta}</p> : <Pendiente que="Respuesta" />}</div>
            </details>
          ))}
        </div>
      </section>
      <Acciones />
    </>
  );
}
