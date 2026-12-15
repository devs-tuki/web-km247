import { contenido } from "@/lib/contenido";
import { metadatos } from "@/lib/seo";
import { schemaMigas } from "@/lib/schema";
import { DIAS } from "@/lib/formato";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Pendiente } from "@/components/Pendiente";
import { Acciones } from "@/components/Acciones";

export async function generateMetadata() {
  return metadatos("comoLlegar");
}

export default async function PaginaComoLlegar() {
  const c = await contenido();
  const { comoLlegar, lugar, paginas } = c;
  const p = paginas.comoLlegar;
  const { lat, lng } = lugar.geo;
  const navegar = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  const embebido = `https://www.google.com/maps?q=${lat},${lng}&z=13&hl=es&output=embed`;
  return (
    <>
      <JsonLd datos={schemaMigas(c, "comoLlegar")} />
      <HeroInterior miga={p.menu} antetitulo="Circuito Chico · Bariloche" titulo={p.h1} foto={p.foto} bajada={comoLlegar.intro}>
        <div className="acciones">
          <a className="boton boton--ambar" href={navegar} target="_blank" rel="noopener" data-evento="como_llegar" data-tipo="pagina">
            Abrir en el GPS
          </a>
        </div>
      </HeroInterior>
      <section className="seccion">
        <div className="contenedor dos-columnas">
          <div className="marco marco--mapa">
            <iframe
              src={embebido}
              title={`Mapa de ${lugar.nombre}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div>
            <h2>Dirección</h2>
            <p>
              <strong>{lugar.nombre}</strong>
              <br />
              {lugar.direccion.calle}
              <br />
              {lugar.direccion.localidad}, {lugar.direccion.region}, Argentina
              {!lugar.geo.confirmado && (
                <>
                  <br />
                  <Pendiente que="Ubicación exacta del pin" />
                </>
              )}
            </p>
            <h2>Horarios</h2>
            {lugar.horarios ? (
              lugar.horarios.map((t) => (
                <div key={t.nombre}>
                  <h3>{t.nombre}</h3>
                  <ul>
                    {t.dias.map((d) => (
                      <li key={d.dia}>
                        {DIAS[d.dia]}: {d.abre} a {d.cierra}
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            ) : (
              <p>
                <Pendiente que="Horarios por temporada" />
              </p>
            )}
          </div>
        </div>
      </section>
      <section className="seccion seccion--crema">
        <div className="contenedor grilla grilla--2">
          <article className="tarjeta">
            <h3>En auto</h3>
            <p>{comoLlegar.auto}</p>
            <p>
              <strong>Estacionamiento:</strong> {comoLlegar.estacionamiento ?? <Pendiente />}
            </p>
          </article>
          <article className="tarjeta">
            <h3>En colectivo o en bici</h3>
            <p>
              <strong>Colectivo:</strong> {comoLlegar.transporte ?? <Pendiente />}
            </p>
            <p>{comoLlegar.bici}</p>
          </article>
        </div>
      </section>
      <Acciones />
    </>
  );
}
