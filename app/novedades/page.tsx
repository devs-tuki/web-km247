import { contenido } from "@/lib/contenido";
import { exigirPublicada } from "@/lib/ocultas";
import { metadatos } from "@/lib/seo";
import { schemaMigas } from "@/lib/schema";
import { notasVisibles } from "@/lib/propias";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Acciones } from "@/components/Acciones";
import { ListaNotas } from "@/components/ListaNotas";

export async function generateMetadata() {
  return metadatos("novedades");
}

export default async function PaginaNovedades() {
  const c = await contenido();
  const { paginas } = c;
  const p = paginas.novedades;
  exigirPublicada(p);
  const lista = notasVisibles(c);
  return (
    <>
      <JsonLd datos={schemaMigas(c, "novedades")} />
      <HeroInterior miga={p.menu} antetitulo="Qué pasa en el km 24,7" titulo={p.h1} foto={p.foto} />
      <section className="seccion">
        <div className="contenedor">
          {lista.length ? <ListaNotas lista={lista} /> : <p>Pronto vamos a publicar novedades.</p>}
        </div>
      </section>
      <Acciones />
    </>
  );
}
