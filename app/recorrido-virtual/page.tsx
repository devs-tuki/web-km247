import { contenido } from "@/lib/contenido";
import { exigirPublicada } from "@/lib/ocultas";
import { metadatos } from "@/lib/seo";
import { schemaMigas } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Acciones } from "@/components/Acciones";

export async function generateMetadata() {
  return metadatos("recorrido");
}

export default async function PaginaRecorrido() {
  const c = await contenido();
  const { paginas, recorrido } = c;
  const p = paginas.recorrido;
  exigirPublicada(p);
  return (
    <>
      <JsonLd datos={schemaMigas(c, "recorrido")} />
      <HeroInterior miga={p.menu} antetitulo="Conocé el parador en 3D" titulo={p.h1} foto={p.foto} bajada={recorrido.texto} />
      <section className="seccion">
        <div className="contenedor">
          <div className="marco marco--3d">
            <iframe
              src={recorrido.matterport}
              title="Recorrido virtual en 3D del parador"
              loading="lazy"
              allow="fullscreen; xr-spatial-tracking"
              allowFullScreen
            />
          </div>
          <p style={{ marginTop: "1rem" }}>
            <a href={recorrido.matterport} target="_blank" rel="noopener">
              Abrir el recorrido en pantalla completa
            </a>
          </p>
        </div>
      </section>
      <Acciones />
    </>
  );
}
