import { contenido } from "@/lib/contenido";
import { exigirPublicada } from "@/lib/ocultas";
import { metadatos } from "@/lib/seo";
import { schemaMigas } from "@/lib/schema";
import { vigente } from "@/lib/formato";
import { VERSION_PRUEBA } from "@/lib/config";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Foto } from "@/components/Foto";
import { Acciones } from "@/components/Acciones";

export async function generateMetadata() {
  return metadatos("tienda");
}

// La tienda del parador (merchandising y obsequios): se muestra, se compra en el Mercado Patagonia.
export default async function PaginaTienda() {
  const c = await contenido();
  const { paginas, tienda } = c;
  const p = paginas.tienda;
  exigirPublicada(p);
  const productos = tienda.productos.filter((x) => vigente(x));
  const categorias = [...new Set(productos.map((x) => x.categoria).filter(Boolean))] as string[];
  return (
    <>
      <JsonLd datos={schemaMigas(c, "tienda")} />
      <HeroInterior miga={p.menu} antetitulo="Mercado Patagonia" titulo={p.h1} bajada={tienda.intro} foto={p.foto} />
      <section className="seccion">
        <div className="contenedor">
          {categorias.length > 1 && (
            <p className="carta-filtros__fila" aria-label="Categorías">
              {categorias.map((k) => (
                <span key={k} className="chip">
                  {k}
                </span>
              ))}
            </p>
          )}
          {productos.length ? (
            <div className="grilla grilla--3" style={{ marginTop: "1.5rem" }}>
              {productos.map((x, n) => (
                <article key={`${x.nombre}-${n}`} className="tarjeta">
                  <Foto foto={x.foto} />
                  {x.categoria && <p className="antetitulo">{x.categoria}</p>}
                  <h3>{x.nombre}</h3>
                  {x.detalle && <p>{x.detalle}</p>}
                  <p className="precio">
                    {x.precio ?? (VERSION_PRUEBA ? <span className="pendiente">precio a confirmar</span> : "Consultá")}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <p>Pronto vamos a mostrar los productos de la tienda.</p>
          )}
          {tienda.aviso && (
            <p className="prosa" style={{ marginTop: "2rem" }}>
              {tienda.aviso}
            </p>
          )}
        </div>
      </section>
      <Acciones />
    </>
  );
}
