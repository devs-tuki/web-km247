import Link from "next/link";
import { Logo } from "./Logo";
import { Reservar } from "./Reservar";
import { pestanasPropias } from "@/lib/propias";
import { rutaOculta } from "@/lib/ocultas";
import { contenido } from "@/lib/contenido";

const todas = [
  { texto: "Restaurante", href: "/restaurante/" },
  { texto: "Centro de Innovación", href: "/tour-cervecero/" },
  { texto: "24.7 Aventura", href: "/actividades/" },
  { texto: "Vení sin reserva", href: "/sin-reserva/" },
  { texto: "Eventos", href: "/eventos/" },
  { texto: "Jardín Botánico", href: "/jardin-botanico/" },
  { texto: "Tienda", href: "/tienda/" },
];
const principales = [
  { texto: "Carta", href: "/carta/" },
  { texto: "Cómo llegar", href: "/como-llegar/" },
  { texto: "Pasaporte", href: "/pasaporte/" },
];

const soloCelular = [
  { texto: "Novedades", href: "/novedades/" },
  { texto: "Preguntas frecuentes", href: "/preguntas-frecuentes/" },
];

export async function Encabezado() {
  const c = await contenido();
  const experiencias = todas.filter((e) => !rutaOculta(c, e.href));
  const propias = pestanasPropias(c).map((p) => ({ texto: p.menu, href: `/${p.slug}/` }));
  const menu = [...principales.filter((e) => !rutaOculta(c, e.href)), ...propias];
  return (
    <header className="encabezado">
      <a className="saltar" href="#contenido">
        Ir al contenido
      </a>
      <div className="encabezado__barra contenedor">
        <Link href="/" className="encabezado__logo" aria-label="KM 24.7 Cervecería Patagonia, inicio">
          <Logo />
        </Link>

        {/* Escritorio */}
        <nav aria-label="Principal" className="nav-escritorio">
          <ul>
            <li className="nav-escritorio__grupo">
              <button type="button" className="nav-escritorio__boton" aria-haspopup="true">
                Experiencias
              </button>
              <ul className="nav-escritorio__sub">
                {experiencias.map((e) => (
                  <li key={e.href}>
                    <Link href={e.href}>{e.texto}</Link>
                  </li>
                ))}
              </ul>
            </li>
            {menu.map((e) => (
              <li key={e.href}>
                <Link href={e.href}>{e.texto}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <Reservar clase="encabezado__reservar" />

        {/* Celular */}
        <details className="nav-movil">
          <summary>
            <span className="hamburguesa" aria-hidden="true" />
            Menú
          </summary>
          <nav aria-label="Principal en celular" className="nav-movil__panel">
            <p className="nav-movil__titulo">Experiencias</p>
            <ul>
              {experiencias.map((e) => (
                <li key={e.href}>
                  <Link href={e.href}>{e.texto}</Link>
                </li>
              ))}
            </ul>
            <ul className="nav-movil__principales">
              {menu.map((e) => (
                <li key={e.href}>
                  <Link href={e.href}>{e.texto}</Link>
                </li>
              ))}
              {soloCelular
                .filter((e) => !rutaOculta(c, e.href))
                .map((e) => (
                  <li key={e.href}>
                    <Link href={e.href}>{e.texto}</Link>
                  </li>
                ))}
            </ul>
          </nav>
        </details>
      </div>
    </header>
  );
}
