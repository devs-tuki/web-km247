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

export async function generateMetadata() {
  return metadatos("inicio");
}

export default async function Inicio() {
  const c = await contenido();
  const { avisos, experiencias, inicio, lugar, paginas, reservas } = c;
  const p = paginas.inicio;
  const avisosVigentes = avisos.filter((a) => vigente(a));
  const destacadas = experiencias.filter((e) => vigente(e) && e.destacada);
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
              <AbiertoHoy horarios={lugar.horarios} sinDato={<Pendiente que="Horario de hoy" />} />
            </li>
            <li>Av. Bustillo km 24,7 · Circuito Chico · Bariloche</li>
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
        <div className="hero__km" aria-hidden="true">
          <small>Circuito Chico</small>
          24,7
        </div>
        <Paisaje />
      </section>

      <section className="seccion">
        <div className="contenedor">
          <p className="frase-lugar">{lugar.frase}</p>
        </div>
      </section>

      <section className="seccion seccion--crema" aria-labelledby="t-espacios">
        <div className="contenedor">
          <p className="antetitulo">Comer y tomar</p>
          <h2 id="t-espacios">Con reserva o sin reserva</h2>
          <div className="grilla grilla--2">
            {inicio.espacios.map((e) => (
              <article key={e.id} id={e.id} className="tarjeta">
                <Foto foto={e.foto} />
                <h3>{e.titulo}</h3>
                <p>{e.texto}</p>
                {e.revisar && <Revisar>{e.revisar}</Revisar>}
                {(e.enlace || e.secundario) && (
                  <div className="acciones" style={{ marginTop: "auto" }}>
                    {e.enlace && (
                      <a className="boton boton--bosque" href={e.enlace.href} target="_blank" rel="noopener" data-evento="reservar" data-tipo="mesa">
                        {e.enlace.texto}
                      </a>
                    )}
                    {e.secundario && (
                      <Link className="boton boton--borde" href={e.secundario.href}>
                        {e.secundario.texto}
                      </Link>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="seccion" aria-labelledby="t-experiencias">
        <div className="contenedor">
          <p className="antetitulo">Experiencias</p>
          <h2 id="t-experiencias">Todo en el mismo lugar</h2>
          <div className="grilla grilla--4">
            {inicio.destacados.map((d) => (
              <Link key={d.href} href={d.href} className="tarjeta tarjeta--enlace">
                {d.foto ? <Foto foto={d.foto} /> : <p className="icono-km">km 24,7</p>}
                <h3>{d.titulo}</h3>
                <p>{d.texto}</p>
                <span className="tarjeta__mas">Ver más →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {destacadas.length > 0 && (
        <section className="seccion seccion--bosque" aria-labelledby="t-aventura">
          <div className="contenedor">
            <p className="antetitulo">24.7 Aventura · De diciembre a abril</p>
            <h2 id="t-aventura">Pedaleá o navegá y volvé por una pinta</h2>
            <div className="grilla grilla--2">
              {destacadas.map((e) => (
                <article key={e.id} className="tarjeta" style={{ color: "var(--tinta)" }}>
                  <Foto foto={e.foto} />
                  <h3>{e.nombre}</h3>
                  <p>{e.resumen}</p>
                  <p className="precio">
                    {pesos(e.precioAdulto)} <small>por persona · {e.duracion}</small>
                  </p>
                  <div className="acciones">
                    <Link className="boton boton--bosque" href={`/actividades/#${e.id}`}>
                      Ver horarios y detalles
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <p style={{ marginTop: "1.5rem" }}>
              <Link href="/actividades/">Ver todas las actividades →</Link>
            </p>
          </div>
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
