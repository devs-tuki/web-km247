import { carta, cartaAviso, paginas } from "@/content/sitio";
import { metadatos } from "@/lib/seo";
import { schemaCarta, schemaMigas } from "@/lib/schema";
import { VERSION_PRUEBA } from "@/lib/config";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Carta } from "@/components/Carta";
import { Revisar } from "@/components/Pendiente";
import { Acciones } from "@/components/Acciones";

export const metadata = metadatos("carta");

export default function PaginaCarta() {
  const p = paginas.carta;
  return (
    <>
      <JsonLd datos={schemaCarta()} />
      <JsonLd datos={schemaMigas("carta")} />
      <HeroInterior
        miga={p.menu}
        antetitulo="Salón principal · Verano 2026"
        titulo={p.h1}
        bajada="Cocina regional y las cervezas de la casa, elaboradas acá mismo. Precios en pesos argentinos."
      />
      <div className="contenedor" style={{ paddingTop: "1.5rem" }}>
        <p className="prosa">{cartaAviso}</p>
        <Revisar>
          precios de la carta verano 2026 y alérgenos de la lista de primavera; en la etapa 2 la carta y los precios
          salen de Kicket. Faltan los precios de las cervezas tradicionales, de la limonada y de los vinos.
        </Revisar>
      </div>
      <Carta secciones={carta.filter((s) => s.publicado)} pendiente={VERSION_PRUEBA} />
      <div style={{ height: "3rem" }} />
      <Acciones />
    </>
  );
}
