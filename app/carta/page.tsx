import Link from "next/link";
import { contenido } from "@/lib/contenido";
import { exigirPublicada } from "@/lib/ocultas";
import { metadatos } from "@/lib/seo";
import { schemaCarta, schemaMigas } from "@/lib/schema";
import { VERSION_PRUEBA } from "@/lib/config";
import { JsonLd } from "@/components/JsonLd";
import { Carta } from "@/components/Carta";
import { Revisar } from "@/components/Pendiente";
import { Acciones } from "@/components/Acciones";

export async function generateMetadata() {
  return metadatos("carta");
}

// La carta es la página que abre el QR de las mesas: arranca directo en las secciones
// y el filtro de alérgenos, sin portada. La carga el local en el backoffice.
export default async function PaginaCarta() {
  const c = await contenido();
  const { carta, paginas } = c;
  const p = paginas.carta;
  exigirPublicada(p);
  const secciones = carta.secciones.filter((s) => s.publicado);
  const sinPrecio = secciones.flatMap((s) => s.items.filter((i) => i.publicado && !i.precio)).length;
  return (
    <>
      <JsonLd datos={schemaCarta(c)} />
      <JsonLd datos={schemaMigas(c, "carta")} />
      <header className="carta-cabeza">
        <div className="contenedor">
          <nav className="migas migas--oscuras" aria-label="Estás en">
            <ol>
              <li>
                <Link href="/">Inicio</Link>
              </li>
              <li aria-current="page">{p.menu}</li>
            </ol>
          </nav>
          <h1>{p.h1}</h1>
          <p className="carta-cabeza__aviso">
            Precios en pesos argentinos. <a href="#alergias">Alergias e intolerancias</a>
          </p>
          {sinPrecio > 0 && (
            <Revisar>
              {sinPrecio === 1 ? "hay un ítem publicado sin precio" : `hay ${sinPrecio} ítems publicados sin precio`}: se
              muestran como &quot;Consultá&quot;. Se cargan en el backoffice, sección Carta.
            </Revisar>
          )}
        </div>
      </header>
      <Carta secciones={secciones} pendiente={VERSION_PRUEBA} />
      <div className="contenedor" style={{ padding: "2rem 0 3rem" }}>
        <p id="alergias" className="prosa carta-aviso">
          {carta.aviso}
        </p>
      </div>
      <Acciones />
    </>
  );
}
