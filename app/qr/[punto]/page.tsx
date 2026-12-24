import Link from "next/link";
import { notFound } from "next/navigation";
import { puntosQr } from "@/content/qr";
import { contenido } from "@/lib/contenido";
import { rutaOculta } from "@/lib/ocultas";
import { waLink } from "@/lib/formato";
import { metadatosDe } from "@/lib/seo";
import { FotoHero } from "@/components/Hero";
import { PreguntasMalta } from "@/components/PreguntasMalta";

// La página que abre el QR de cada punto del parador (content/qr.ts). Nunca se indexa: es de los carteles.
export const dynamicParams = false;

export function generateStaticParams() {
  return puntosQr.map(({ punto }) => ({ punto }));
}

type Props = { params: Promise<{ punto: string }> };
const buscar = async (params: Props["params"]) => {
  const { punto } = await params;
  return puntosQr.find((p) => p.punto === punto);
};

export async function generateMetadata({ params }: Props) {
  const p = await buscar(params);
  if (!p) return {};
  return metadatosDe({ titulo: p.frase, descripcion: p.bajada, ruta: `/qr/${p.punto}/`, indexable: false });
}

export default async function PaginaQr({ params }: Props) {
  const p = await buscar(params);
  if (!p) notFound();
  const c = await contenido();
  const { lugar } = c;
  return (
    <section className="hero hero--con-foto hero--qr">
      <FotoHero foto={p.foto} />
      <div className="contenedor hero__interior">
        <h1>{p.frase}</h1>
        <p className="bajada">{p.bajada}</p>
        <PreguntasMalta
          punto={p.punto}
          preguntas={p.preguntas.map((texto) => ({ texto, whatsapp: waLink(lugar.whatsapp.numero, texto) }))}
        />
        {!rutaOculta(c, "/carta/") && (
          <p className="qr-carta">
            <Link href="/carta/">Ver la carta</Link>
          </p>
        )}
      </div>
    </section>
  );
}
