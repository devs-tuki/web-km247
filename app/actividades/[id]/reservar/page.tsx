import Link from "next/link";
import { notFound } from "next/navigation";
import { contenido } from "@/lib/contenido";
import { exigirPublicada } from "@/lib/ocultas";
import { metadatosDe } from "@/lib/seo";
import { vigente } from "@/lib/formato";
import { VERSION_PRUEBA } from "@/lib/config";
import { FormularioCompra } from "@/components/FormularioCompra";
import { Revisar } from "@/components/Pendiente";

// DEMOSTRACIÓN: el formulario de compra de una actividad, para mostrarle a 24/7 el recorrido completo.
// Solo existe en la versión de prueba (sin SITIO_INDEXAR=si). No reserva, no cobra y no manda los datos
// a ningún lado. En producción se conecta a la API de reservas de Kicket por el protocolo; hasta entonces
// esta página no existe (404) y el botón de la actividad sigue yendo al link de compra o a WhatsApp.
export const dynamicParams = true;

export async function generateStaticParams() {
  if (!VERSION_PRUEBA) return [];
  return (await contenido()).experiencias.filter((e) => vigente(e)).map((e) => ({ id: e.id }));
}

type Props = { params: Promise<{ id: string }> };
const buscar = async (id: string) => (await contenido()).experiencias.find((e) => e.id === id && vigente(e));

export async function generateMetadata({ params }: Props) {
  const e = await buscar((await params).id);
  if (!e || !VERSION_PRUEBA) return {};
  return metadatosDe({
    titulo: `Reservar ${e.nombre}`,
    descripcion: `Reservá ${e.nombre} en KM 24.7 Cervecería Patagonia.`,
    ruta: `/actividades/${e.id}/reservar/`,
    indexable: false,
  });
}

export default async function PaginaReservar({ params }: Props) {
  const e = await buscar((await params).id);
  if (!e || !VERSION_PRUEBA) notFound();
  const { actividadesComun, paginas } = await contenido();
  exigirPublicada(paginas.actividades);
  return (
    <section className="seccion compra">
      <div className="contenedor">
        <nav className="migas" aria-label="Estás en">
          <ol>
            <li>
              <Link href="/">Inicio</Link>
            </li>
            <li>
              <Link href={`/actividades/#${e.id}`}>Actividades</Link>
            </li>
            <li aria-current="page">Reservar</li>
          </ol>
        </nav>
        <p className="antetitulo">{actividadesComun.prestador}</p>
        <h1>Reservar {e.nombre}</h1>
        <Revisar>
          este formulario es una demostración. No reserva, no cobra y no guarda los datos. Cuando Kicket habilite las
          reservas por API, los lugares, el pago y el comprobante salen de ahí.
        </Revisar>
        <FormularioCompra
          actividad={{
            nombre: e.nombre,
            duracion: e.duracion,
            horarios: e.horarios,
            cupo: e.cupo,
            precioAdulto: e.precioAdulto,
            precioMenor: e.precioMenor ?? null,
            infantes: e.infantes,
            foto: e.foto ?? null,
          }}
          encuentro={actividadesComun.encuentro}
          cancelacion={actividadesComun.cancelacion}
          volver={`/actividades/#${e.id}`}
        />
      </div>
    </section>
  );
}
