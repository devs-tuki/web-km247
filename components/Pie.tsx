import Link from "next/link";
import { contenido } from "@/lib/contenido";
import { telVisible, waLink, DIAS } from "@/lib/formato";
import { Logo } from "./Logo";
import { Pendiente } from "./Pendiente";
import { propiasVisibles } from "@/lib/propias";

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
                  {t.dias.map((d) => `${DIAS[d.dia]} ${d.abre} a ${d.cierra}`).join(", ")}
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
            <li>
              WhatsApp:{" "}
              <a href={waLink(lugar.whatsapp.numero, mensajesWhatsapp.general)} data-evento="whatsapp" data-tipo="pie">
                {telVisible(lugar.whatsapp.numero)}
              </a>{" "}
              {!lugar.whatsapp.confirmado && <Pendiente que="Número único" />}
            </li>
            <li>
              Teléfono:{" "}
              {lugar.telefono ? <a href={`tel:${lugar.telefono}`}>{lugar.telefono}</a> : <Pendiente />}
            </li>
            <li>
              Email: {lugar.email ? <a href={`mailto:${lugar.email}`}>{lugar.email}</a> : <Pendiente />}
            </li>
            {lugar.redes.map((r) => (
              <li key={r.href}>
                <a href={r.href} target="_blank" rel="noopener">
                  {r.texto}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav className="pie__nav" aria-label="Secciones">
          <h2>Secciones</h2>
          <ul>
            {Object.values(paginas)
              .filter((p) => p.ruta !== "/")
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
      <div className="contenedor pie__legal">
        <p>
          © {new Date().getFullYear()} {lugar.nombre}. Beber con moderación. Prohibida la venta de alcohol a menores
          de 18 años.
        </p>
      </div>
    </footer>
  );
}
