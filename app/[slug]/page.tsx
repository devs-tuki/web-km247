import { notFound } from "next/navigation";
import { metadatosDe } from "@/lib/seo";
import { propiasVisibles } from "@/lib/propias";
import { contenido } from "@/lib/contenido";
import { SITIO_URL } from "@/lib/config";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Bloques } from "@/components/Bloques";
import { Acciones } from "@/components/Acciones";

// Una página que la cuenta crea en el backoffice existe sin volver a publicar el sitio.
export const dynamicParams = true;

export async function generateStaticParams() {
  return propiasVisibles(await contenido()).map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function buscar(slug: string) {
  return propiasVisibles(await contenido()).find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: Props) {
  const p = await buscar((await params).slug);
  if (!p) return {};
  return metadatosDe({ titulo: p.titulo, descripcion: p.descripcion, ruta: `/${p.slug}/`, indexable: !p.ejemplo });
}

export default async function PaginaPropia({ params }: Props) {
  const p = await buscar((await params).slug);
  if (!p) notFound();
  return (
    <>
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: p.titulo,
          description: p.descripcion,
          url: `${SITIO_URL}/${p.slug}/`,
          isPartOf: { "@id": `${SITIO_URL}/#web` },
          ...(p.hasta ? { expires: p.hasta } : {}),
        }}
      />
      {p.ejemplo && (
        <div className="contenedor">
          <p className="revisar">
            Para revisar con 24/7: esta es una página de ejemplo. Muestra la plantilla con la que el equipo del parador va
            a crear sus propias páginas y promociones. No se publica.
          </p>
        </div>
      )}
      <HeroInterior
        miga={p.menu}
        antetitulo={p.tipo === "promocion" ? (p.hasta ? `Promoción hasta el ${p.hasta.split("-").reverse().join("/")}` : "Promoción") : undefined}
        titulo={p.h1}
        bajada={p.bajada}
        foto={p.foto}
      />
      <div className="seccion">
        <div className="contenedor pagina-propia">
          <Bloques bloques={p.bloques} />
        </div>
      </div>
      <Acciones />
    </>
  );
}
