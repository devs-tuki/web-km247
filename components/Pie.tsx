import Link from "next/link";
import { contenido } from "@/lib/contenido";
import { telVisible, waLink, resumenHorarios } from "@/lib/formato";
import { Logo } from "./Logo";
import { Pendiente } from "./Pendiente";
import { MALTA_ACTIVA } from "./Malta";
import { AbrirMalta } from "./AbrirMalta";
import { propiasVisibles } from "@/lib/propias";
import { rutaOculta } from "@/lib/ocultas";

/** Íconos redondos de redes, como en el pie del sitio actual. Una red sin ícono muestra su inicial. */
function IconoRed({ href, texto }: { href: string; texto: string }) {
  if (/instagram\.com/.test(href))
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
      </svg>
    );
  if (/youtube\.com|youtu\.be/.test(href))
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path fill="currentColor" d="M21.6 7.6a2.6 2.6 0 0 0-1.8-1.9C18.1 5.2 12 5.2 12 5.2s-6.100 0-7.800.5A2.6 2.6 0 0 0 2.400 7.600 28 28 0 0 0 2 12a28 28 0 0 0 .4 4.400 2.600 2.600 0 0 0 1.800 1.900c1.700.5 7.800.5 7.800.5s6.100 0 7.800-.5a2.600 2.600 0 0 0 1.800-1.900A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.400ZM10 15.200V8.800l5.300 3.200Z" />
      </svg>
    );
  return <strong aria-hidden="true">{texto.slice(0, 1).toUpperCase()}</strong>;
}

export async function Pie() {
  const c = await contenido();
  const { lugar, mensajesWhatsapp, paginas } = c;
  const mapa = `https://www.google.com/maps/dir/?api=1&destination=${lugar.geo.lat},${lugar.geo.lng}`;
  return (
    <footer className="pie">
      <div className="contenedor pie__grilla">
        <div className="pie__marca">
          <Logo />
          <p>{lugar.descripcionCorta}</p>
        </div>
        <address className="pie__datos">
          <h2>Visitanos</h2>
          <p>
            <strong>{lugar.nombre}</strong>
            <br />
            {lugar.direccion.calle}
            <br />
            {lugar.direccion.localidad}, {lugar.direccion.region}, Argentina
          </p>
          <p>
            <a href={mapa} data-evento="como_llegar" target="_blank" rel="noopener">
              Cómo llegar
            </a>
          </p>
          <h2>Horarios</h2>
          {lugar.horarios ? (
            <ul className="pie__horarios">
              {lugar.horarios.map((t) => (
                <li key={t.nombre}>
                  <strong>{t.nombre}:</strong>{" "}
                  {resumenHorarios(t.dias)}
                </li>
              ))}
            </ul>
          ) : (
            <p>
              <Pendiente que="Horarios por temporada" />
            </p>
          )}
        </address>
        <div className="pie__contacto">
          <h2>Contacto</h2>
          <ul>
            {MALTA_ACTIVA && (
              <li>
                Consultas y reservas: <AbrirMalta clase="enlace-boton">escribile a Malta</AbrirMalta>
              </li>
            )}
            <li>
              Eventos, por WhatsApp:{" "}
              <a href={waLink(lugar.whatsapp.numero, mensajesWhatsapp.eventos)} data-evento="whatsapp" data-tipo="pie">
                {telVisible(lugar.whatsapp.numero)}
              </a>
            </li>
            {lugar.telefono && (
              <li>
                Teléfono: <a href={`tel:${lugar.telefono}`}>{lugar.telefono}</a>
              </li>
            )}
            {lugar.email && (
              <li>
                Email: <a href={`mailto:${lugar.email}`}>{lugar.email}</a>
              </li>
            )}
          </ul>
        </div>
        <nav className="pie__nav" aria-label="Secciones">
          <h2>Secciones</h2>
          <ul>
            {Object.values(paginas)
              .filter((p) => p.ruta !== "/" && !rutaOculta(c, p.ruta))
              .map((p) => (
                <li key={p.ruta}>
                  <Link href={p.ruta}>{p.menu}</Link>
                </li>
              ))}
            {propiasVisibles(c).map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}/`}>{p.menu}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      {lugar.redes.length > 0 && (
        <ul className="pie__redes contenedor" aria-label="Redes">
          {lugar.redes.map((r) => (
            <li key={r.href}>
              <a href={r.href} target="_blank" rel="noopener" aria-label={r.texto} title={r.texto}>
                <IconoRed href={r.href} texto={r.texto} />
              </a>
            </li>
          ))}
        </ul>
      )}
      <div className="contenedor pie__legal">
        <p>
          © {new Date().getFullYear()} {lugar.nombre}. Beber con moderación. Prohibida la venta de alcohol a menores
          de 18 años.
        </p>
      </div>
    </footer>
  );
}
