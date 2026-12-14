import { paginas } from "@/content/sitio";
import { metadatos } from "@/lib/seo";
import { schemaMigas } from "@/lib/schema";
import { notasVisibles } from "@/lib/propias";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Acciones } from "@/components/Acciones";
import { ListaNotas } from "@/components/ListaNotas";

export const metadata = metadatos("novedades");

export default function PaginaNovedades() {
  const p = paginas.novedades;
  const lista = notasVisibles();
  return (
    <>
      <JsonLd datos={schemaMigas("novedades")} />
      <HeroInterior miga={p.menu} antetitulo="Qué pasa en el km 24,7" titulo={p.h1} />
      <section className="seccion">
        <div className="contenedor">
          {lista.length ? <ListaNotas lista={lista} /> : <p>Pronto vamos a publicar novedades.</p>}
        </div>
      </section>
      <Acciones />
    </>
  );
}
