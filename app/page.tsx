import Link from "next/link";
import { contenido } from "@/lib/contenido";
import { metadatos } from "@/lib/seo";
import { schemaLugar } from "@/lib/schema";
import { pesos, vigente } from "@/lib/formato";
import { JsonLd } from "@/components/JsonLd";
import { Paisaje } from "@/components/Paisaje";
import { AbiertoHoy } from "@/components/AbiertoHoy";
import { Pendiente, Revisar } from "@/components/Pendiente";
import { Reservar } from "@/components/Reservar";
import { Acciones } from "@/components/Acciones";
import { Foto } from "@/components/Foto";
import { FotoHero } from "@/components/Hero";
import type { Foto as DatosFoto } from "@/content/tipos";

export async function generateMetadata() {
  return metadatos("inicio");
}

/** Clase de una tarjeta-foto: con foto lleva el velo; sin foto queda el verde con textura. */
const claseTarjeta = (foto?: DatosFoto | null) => `tarjeta-foto${foto ? " tarjeta-foto--con-foto" : ""}`;

/** Reparte las tarjetas en filas de 3 o 4 (hasta 4 van en una sola), como el sitio actual: 7 quedan en 3 + 4. */
function filas<T>(lista: T[]): T[][] {
  const n = lista.length;
  const cuantas = Math.max(1, Math.ceil(n / 4));
  const base = Math.floor(n / cuantas);
  const largas = n % cuantas;
  const out: T[][] = [];
  let i = 0;
  for (let f = 0; f < cuantas; f++) {
    const largo = base + (f >= cuantas - largas ? 1 : 0);
    out.push(lista.slice(i, i + largo));
    i += largo;
  }
  return out;
}

export default async function Inicio() {
  const c = await contenido();
  const { avisos, experiencias, inicio, lugar, paginas, reservas } = c;
  const p = paginas.inicio;
  const avisosVigentes = avisos.filter((a) => vigente(a));
  const destacadas = experiencias.filter((e) => vigente(e) && e.destacada);
  const tarjetas = [
    ...inicio.espacios.map((e) => ({ tipo: "espacio" as const, e })),
    ...inicio.destacados.map((d) => ({ tipo: "destacado" as const, d })),
  ];
  const mapa = `https://www.google.com/maps/dir/?api=1&destination=${lugar.geo.lat},${lugar.geo.lng}`;

  return (
    <>
      <JsonLd datos={schemaLugar(c)} />

      <section className={`hero${p.foto ? " hero--con-foto" : ""}`}>
        <FotoHero foto={p.foto} />
        <div className="contenedor hero__interior">
          {avisosVigentes.map((a) => (
            <p key={a.texto} className="revisar" role="status">
              {a.texto}
            </p>
          ))}
          <ul className="hero__datos">
            <li>
              <span className="punto" aria-hidden="true" />
              <AbiertoHoy horarios={lugar.horarios} excepciones={lugar.excepciones} sinDato={<Pendiente que="Horario de hoy" />} />
            </li>
            <li>{lugar.direccion.calle} · Bariloche</li>
          </ul>
          <p className="antetitulo">{lugar.nombre}</p>
          <h1>{p.h1}</h1>
          <p className="bajada">{inicio.bajada}</p>
          <div className="acciones">
            <Reservar />
            <Link className="boton boton--borde" href="/carta/">
              Ver la carta
            </Link>
            <a className="boton boton--borde" href={mapa} target="_blank" rel="noopener" data-evento="como_llegar" data-tipo="portada">
              Cómo llegar
            </a>
          </div>
        </div>
        {!p.foto && <Paisaje />}
      </section>

      <section className="seccion seccion--frase">
        <div className="contenedor">
          <p className="frase-lugar">{lugar.frase}</p>
        </div>
      </section>

      {/* Las tarjetas-foto del sitio actual: a todo el ancho, en filas de 3 o 4 */}
      <section className="mosaico" aria-labelledby="t-experiencias">
        <h2 id="t-experiencias" className="titulo-seccion">
          Nuestras experiencias
        </h2>
        {filas(tarjetas).map((fila, n) => (
          <div
            key={n}
            className={`mosaico__fila${n === 0 ? " mosaico__fila--alta" : ""}`}
            style={{ "--columnas": fila.length } as React.CSSProperties}
          >
            {fila.map((t) =>
              t.tipo === "espacio" ? (
                <article key={t.e.id} id={t.e.id} className={claseTarjeta(t.e.foto)}>
                  <Foto foto={t.e.foto} clase="tarjeta-foto__foto" />
                  <h3>{t.e.titulo}</h3>
                  <p>{t.e.texto}</p>
                  {t.e.revisar && <Revisar>{t.e.revisar}</Revisar>}
                  {(t.e.enlace || t.e.secundario) && (
                    <div className="acciones">
                      {t.e.enlace && (
                        <a className="boton boton--borde" href={t.e.enlace.href} target="_blank" rel="noopener" data-evento="reservar" data-tipo="mesa">
                          {t.e.enlace.texto}
                        </a>
                      )}
                      {t.e.secundario && (
                        <Link className="boton boton--borde" href={t.e.secundario.href}>
                          {t.e.secundario.texto}
                        </Link>
                      )}
                    </div>
                  )}
                </article>
              ) : (
                <Link key={t.d.href} href={t.d.href} className={claseTarjeta(t.d.foto)}>
                  <Foto foto={t.d.foto} clase="tarjeta-foto__foto" />
                  <h3>{t.d.titulo}</h3>
                  <p>{t.d.texto}</p>
                  <span className="boton boton--borde">Ver más</span>
                </Link>
              ),
            )}
          </div>
        ))}
      </section>

      {destacadas.length > 0 && (
        <section className="seccion mosaico" aria-labelledby="t-aventura">
          <h2 id="t-aventura" className="titulo-seccion">
            Pedaleá o navegá y volvé por una pinta
          </h2>
          <p className="titulo-seccion__bajada">24.7 Aventura · Con reserva anticipada</p>
          {filas(destacadas).map((fila, n) => (
            <div key={n} className="mosaico__fila" style={{ "--columnas": fila.length } as React.CSSProperties}>
              {fila.map((e) => (
                <article key={e.id} className={claseTarjeta(e.foto)}>
                  <Foto foto={e.foto} clase="tarjeta-foto__foto" />
                  <h3>{e.nombre}</h3>
                  <p>{e.resumen}</p>
                  <p className="precio">
                    {pesos(e.precioAdulto)} <small>por persona · {e.duracion}</small>
                  </p>
                  <Link className="boton boton--borde" href={`/actividades/#${e.id}`}>
                    Ver detalles y reservar
                  </Link>
                </article>
              ))}
            </div>
          ))}
          <p className="mosaico__pie">
            <Link href="/actividades/">Ver todas las actividades →</Link>
          </p>
        </section>
      )}

      <section className="seccion seccion--crema" aria-labelledby="t-visita">
        <div className="contenedor dos-columnas">
          <div>
            <p className="antetitulo">Planificá tu visita</p>
            <h2 id="t-visita">Dónde estamos y cuándo abrimos</h2>
            <dl className="datos">
              <dt>Dirección</dt>
              <dd>
                {lugar.direccion.calle}, {lugar.direccion.localidad}, {lugar.direccion.region}
              </dd>
              <dt>Horarios</dt>
              <dd>{lugar.horarios ? <Link href="/como-llegar/">Ver horarios por temporada</Link> : <Pendiente />}</dd>
              <dt>Reservas</dt>
              <dd>
                Mesas en el Salón por{" "}
                <a href={reservas.mesa.href} target="_blank" rel="noopener" data-evento="reservar" data-tipo="mesa">
                  Woki
                </a>
                , hasta 10 personas por mesa.
              </dd>
            </dl>
            <div className="acciones">
              <Link className="boton boton--bosque" href="/como-llegar/">
                Cómo llegar
              </Link>
              <Link className="boton boton--borde" href="/preguntas-frecuentes/">
                Preguntas frecuentes
              </Link>
            </div>
          </div>
          <div>
            <h3>Pasaporte Patagonia</h3>
            <p>Sumá puntos y beneficios en cada visita, y pagá con tu saldo en todos los puntos de venta del parador.</p>
            <p>
              <Link href="/pasaporte/">Cómo funciona el Pasaporte →</Link>
            </p>
            <h3>Recorrido virtual</h3>
            <p>Mirá el salón, la terraza, la fábrica y el jardín cervecero en 3D antes de venir.</p>
            <p>
              <Link href="/recorrido-virtual/">Hacer el recorrido →</Link>
            </p>
          </div>
        </div>
      </section>

      <Acciones />
    </>
  );
}
