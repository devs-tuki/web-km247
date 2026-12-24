import Link from "next/link";
import { contenido } from "@/lib/contenido";
import { rutaOculta } from "@/lib/ocultas";
import { metadatos } from "@/lib/seo";
import { schemaLugar } from "@/lib/schema";
import { resumenHorarios, vigente, waLink } from "@/lib/formato";
import { JsonLd } from "@/components/JsonLd";
import { Paisaje } from "@/components/Paisaje";
import { AbiertoHoy } from "@/components/AbiertoHoy";
import { Pendiente } from "@/components/Pendiente";
import { MALTA_ACTIVA } from "@/components/Malta";
import { AbrirMalta } from "@/components/AbrirMalta";
import { Acciones } from "@/components/Acciones";
import { Foto } from "@/components/Foto";
import { FotoHero } from "@/components/Hero";

export async function generateMetadata() {
  return metadatos("inicio");
}

export default async function Inicio() {
  const c = await contenido();
  const { avisos, inicio, lugar, mensajesWhatsapp, paginas } = c;
  const p = paginas.inicio;
  const va = (ruta: string) => !rutaOculta(c, ruta);
  const avisosVigentes = avisos.filter((a) => vigente(a));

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
        </div>
        {!p.foto && <Paisaje />}
      </section>

      <section className="entradas" aria-label="Cómo querés vivir Patagonia">
        <ul className="contenedor entradas__grilla">
          {inicio.espacios.map((e) => (
            <li key={e.id} id={e.id} className="entrada">
              <Foto foto={e.foto} clase="entrada__foto" />
              <div className="entrada__texto">
                <h2>{e.titulo}</h2>
                <p>{e.texto}</p>
                {e.enlace && (
                  <a className="boton boton--bosque entrada__boton" href={e.enlace.href} data-evento="entrada" data-tipo={e.id}>
                    {e.enlace.texto}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
      {inicio.destacados.map((d) => (
        <p key={d.href} className="franja">
          {d.titulo} <Link href={d.href}>{d.texto}</Link>
        </p>
      ))}

      <section className="seccion seccion--frase">
        <div className="contenedor">
          <p className="frase-lugar">{lugar.frase}</p>
        </div>
      </section>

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
              <dd>
                {lugar.horarios ? (
                  lugar.horarios.map((t) => (
                    <span key={t.nombre} style={{ display: "block" }}>
                      {t.nombre}: {resumenHorarios(t.dias)}
                    </span>
                  ))
                ) : (
                  <Pendiente />
                )}
              </dd>
              {(MALTA_ACTIVA || va("/preguntas-frecuentes/")) && (
                <>
                  <dt>Consultas</dt>
                  <dd>
                    {MALTA_ACTIVA ? (
                      <AbrirMalta clase="enlace-boton">Escribile a Malta, nuestra asistente</AbrirMalta>
                    ) : (
                      <Link href="/preguntas-frecuentes/">Preguntas frecuentes</Link>
                    )}
                  </dd>
                </>
              )}
              <dt>Eventos</dt>
              <dd>
                <a href={waLink(lugar.whatsapp.numero, mensajesWhatsapp.eventos)} data-evento="whatsapp" data-tipo="portada">
                  WhatsApp de Eventos
                </a>
              </dd>
            </dl>
            <div className="acciones">
              {va("/como-llegar/") && (
                <Link className="boton boton--bosque" href="/como-llegar/">
                  Cómo llegar
                </Link>
              )}
              {va("/preguntas-frecuentes/") && (
                <Link className="boton boton--borde" href="/preguntas-frecuentes/">
                  Preguntas frecuentes
                </Link>
              )}
            </div>
          </div>
          <div>
            {va("/pasaporte/") && (
              <>
                <h3>Pasaporte Patagonia</h3>
                <p>Sumá puntos y beneficios en cada visita, y pagá con tu saldo en todos los puntos de venta del parador.</p>
                <p>
                  <Link href="/pasaporte/">Cómo funciona el Pasaporte →</Link>
                </p>
              </>
            )}
            {va("/recorrido-virtual/") && (
              <>
                <h3>Recorrido virtual</h3>
                <p>Mirá el salón, la terraza, la fábrica y el jardín cervecero en 3D antes de venir.</p>
                <p>
                  <Link href="/recorrido-virtual/">Hacer el recorrido →</Link>
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <Acciones />
    </>
  );
}
