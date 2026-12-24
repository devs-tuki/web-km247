import Link from "next/link";
import { notFound } from "next/navigation";
import { contenido } from "@/lib/contenido";
import { metadatosDe } from "@/lib/seo";
import { notasVisibles } from "@/lib/propias";
import { SITIO_URL } from "@/lib/config";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Bloques } from "@/components/Bloques";
import { Acciones } from "@/components/Acciones";

// Una novedad que la cuenta publica en el backoffice existe sin volver a publicar el sitio.
export const dynamicParams = true;

export async function generateStaticParams() {
  return notasVisibles(await contenido()).map((n) => ({ slug: n.slug }));
}

type Props = { params: Promise<{ slug: string }> };
const buscar = async (slug: string) => notasVisibles(await contenido()).find((n) => n.slug === slug);

export async function generateMetadata({ params }: Props) {
  const n = await buscar((await params).slug);
  if (!n) return {};
  return metadatosDe({ titulo: n.titulo, descripcion: n.descripcion, ruta: `/novedades/${n.slug}/`, tipo: "article" });
}

export default async function PaginaNota({ params }: Props) {
  const n = await buscar((await params).slug);
  if (!n) notFound();
  const { lugar } = await contenido();
  const url = `${SITIO_URL}/novedades/${n.slug}/`;
  return (
    <>
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: n.titulo,
          description: n.descripcion,
          datePublished: n.fecha,
          url,
          mainEntityOfPage: url,
          image: `${SITIO_URL}/og.png`,
          author: { "@type": "Organization", name: lugar.nombre, url: `${SITIO_URL}/` },
          publisher: { "@id": `${SITIO_URL}/#lugar` },
          inLanguage: "es-AR",
        }}
      />
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITIO_URL}/` },
            { "@type": "ListItem", position: 2, name: "Novedades", item: `${SITIO_URL}/novedades/` },
            { "@type": "ListItem", position: 3, name: n.titulo, item: url },
          ],
        }}
      />
      <HeroInterior miga="Novedades" antetitulo={n.fechaTexto} titulo={n.titulo} foto={n.foto} />
      <article className="seccion">
        <div className="contenedor pagina-propia">
          <Bloques bloques={n.bloques} />
          <p style={{ marginTop: "2rem" }}>
            <Link href="/novedades/">← Todas las novedades</Link>
          </p>
        </div>
      </article>
      <Acciones />
    </>
  );
}
