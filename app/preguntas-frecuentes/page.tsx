import { contenido } from "@/lib/contenido";
import { exigirPublicada } from "@/lib/ocultas";
import { metadatos } from "@/lib/seo";
import { schemaMigas, schemaPreguntas } from "@/lib/schema";
import { VERSION_PRUEBA } from "@/lib/config";
import { vigente } from "@/lib/formato";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Pendiente } from "@/components/Pendiente";
import { Acciones } from "@/components/Acciones";

export async function generateMetadata() {
  return metadatos("preguntas");
}

export default async function PaginaPreguntas() {
  const c = await contenido();
  const { paginas, preguntas } = c;
  const p = paginas.preguntas;
  exigirPublicada(p);
  // Sin respuesta, la pregunta solo se ve en la versión de prueba.
  const lista = preguntas.filter((q) => vigente(q) && (q.respuesta || VERSION_PRUEBA));
  return (
    <>
      <JsonLd datos={schemaPreguntas(c)} />
      <JsonLd datos={schemaMigas(c, "preguntas")} />
      <HeroInterior miga={p.menu} antetitulo="Antes de venir" titulo={p.h1} foto={p.foto} />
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
