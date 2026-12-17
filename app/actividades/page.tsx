import Link from "next/link";
import { contenido } from "@/lib/contenido";
import { VERSION_PRUEBA } from "@/lib/config";
import { Foto } from "@/components/Foto";
import { metadatos } from "@/lib/seo";
import { schemaActividades, schemaMigas } from "@/lib/schema";
import { pesos, vigente, waLink } from "@/lib/formato";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Revisar } from "@/components/Pendiente";
import { Acciones } from "@/components/Acciones";

export async function generateMetadata() {
  return metadatos("actividades");
}

const CATEGORIAS = { bici: "E-bike", navegacion: "Navegación", combinada: "Día completo" } as const;

export default async function PaginaActividades() {
  const c = await contenido();
  const { actividadesComun, experiencias, lugar, mensajesWhatsapp, paginas } = c;
  const p = paginas.actividades;
  const lista = experiencias.filter((e) => vigente(e));
  return (
    <>
      <JsonLd datos={schemaActividades(c)} />
      <JsonLd datos={schemaMigas(c, "actividades")} />
      <HeroInterior
        miga={p.menu}
        antetitulo={`${actividadesComun.prestador} · Temporada 2026-27`}
        titulo={p.h1} foto={p.foto}
        bajada="Salidas con guía desde el parador: en bicicleta eléctrica por el Circuito Chico, en semirrígido por el Lago Moreno, o las dos cosas en un día completo."
      >
        <ul className="hero__datos" style={{ marginTop: "1.25rem" }}>
          <li>Todos los días, del 15 de diciembre al 30 de abril</li>
          <li>Guía en español e inglés</li>
          <li>Cancelación gratis hasta 72 h antes</li>
        </ul>
      </HeroInterior>

      <section className="seccion">
        <div className="contenedor">
          <Revisar>
            datos del catálogo de 24.7 Aventura cargado en Taakit. Confirmar actividades, precios y horarios, y los links de
            compra de Kicket. Mientras no estén, el botón abre WhatsApp.
          </Revisar>
          <div className="grilla" style={{ gap: "1.75rem" }}>
            {lista.map((e) => (
              <article key={e.id} id={e.id} className="experiencia">
                <div className="experiencia__cabeza">
                  <Foto foto={e.foto} />
                  <p style={{ margin: "0 0 0.5rem" }}>
                    <span className="etiqueta">{CATEGORIAS[e.categoria]}</span>
                    {e.destacada && <span className="etiqueta etiqueta--ambar">Destacada</span>}
                  </p>
                  <h2 style={{ fontSize: "1.75rem" }}>{e.nombre}</h2>
                  <p style={{ margin: 0 }}>{e.resumen}</p>
                </div>
                <div className="experiencia__cuerpo dos-columnas">
                  <div>
                    <p>{e.descripcion}</p>
                    <h3>Incluye</h3>
                    <ul className="lista-check">
                      {e.incluye.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                    <details className="desplegable">
                      <summary>Requisitos, qué llevar y clima</summary>
                      <dl className="datos">
                        <dt>Requisitos</dt>
                        <dd>{e.requisitos}</dd>
                        <dt>Qué llevar</dt>
                        <dd>{e.llevar}</dd>
                        <dt>Clima</dt>
                        <dd>{e.clima}</dd>
                        <dt>No incluye</dt>
                        <dd>{e.noIncluye.join(", ")}.</dd>
                      </dl>
                    </details>
                  </div>
                  <div>
                    <p className="precio">
                      {pesos(e.precioAdulto)} <small>por persona</small>
                    </p>
                    <p style={{ color: "var(--gris)" }}>
                      {e.precioMenor ? `Menores ${e.precioMenor.edades}: ${pesos(e.precioMenor.precio)}. ` : ""}
                      {e.infantes}
                    </p>
                    <dl className="datos">
                      <dt>Duración</dt>
                      <dd>{e.duracion}</dd>
                      <dt>Días</dt>
                      <dd>{e.dias}</dd>
                      <dt>Lugares</dt>
                      <dd>Hasta {e.cupo} por salida</dd>
                    </dl>
                    <p style={{ margin: "1rem 0 0", fontWeight: 700 }}>Salidas</p>
                    <ul className="horarios-chips">
                      {e.horarios.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    {e.linkCompra || !VERSION_PRUEBA ? (
                      <a
                        className="boton boton--ambar"
                        href={e.linkCompra ?? waLink(lugar.whatsapp.numero, `${mensajesWhatsapp.actividades} Me interesa ${e.nombre}.`)}
                        target="_blank"
                        rel="noopener"
                        data-evento="reservar"
                        data-tipo="actividad"
                      >
                        {e.linkCompra ? "Comprar" : "Consultar y reservar"}
                      </a>
                    ) : (
                      // DEMOSTRACIÓN: en la versión de prueba el botón abre el formulario de compra de muestra.
                      <Link className="boton boton--ambar" href={`/actividades/${e.id}/reservar/`} data-evento="reservar" data-tipo="actividad">
                        Reservar
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="seccion seccion--crema">
        <div className="contenedor">
          <h2>Antes de salir</h2>
          <dl className="datos">
            <dt>Punto de encuentro</dt>
            <dd>{actividadesComun.encuentro}</dd>
            <dt>Cancelación</dt>
            <dd>{actividadesComun.cancelacion}</dd>
            <dt>Idiomas</dt>
            <dd>{actividadesComun.idiomas}</dd>
            <dt>No incluye</dt>
            <dd>{actividadesComun.noIncluye}</dd>
          </dl>
        </div>
      </section>
      <Acciones mensaje="actividades" />
    </>
  );
}
