import Link from "next/link";
import { Paisaje } from "./Paisaje";
import type { Foto } from "@/content/tipos";
import { srcFoto } from "@/lib/formato";

export function HeroInterior({
  antetitulo,
  titulo,
  bajada,
  miga,
  foto,
  children,
}: {
  antetitulo?: string;
  titulo: string;
  bajada?: string;
  miga: string;
  foto?: Foto | null;
  children?: React.ReactNode;
}) {
  return (
    <section className={`hero hero--interior${foto ? " hero--con-foto" : ""}`}>
      <FotoHero foto={foto} />
      <div className="contenedor hero__interior">
        <nav className="migas" aria-label="Estás en">
          <ol>
            <li>
              <Link href="/">Inicio</Link>
            </li>
            <li aria-current="page">{miga}</li>
          </ol>
        </nav>
        {antetitulo && <p className="antetitulo">{antetitulo}</p>}
        <h1>{titulo}</h1>
        {bajada && <p className="bajada">{bajada}</p>}
        {children}
      </div>
      {!foto && <Paisaje />}
    </section>
  );
}

/** La foto de arriba de una página: la elige la cuenta en el backoffice; sin foto queda el dibujo. */
export function FotoHero({ foto }: { foto?: Foto | null }) {
  if (!foto) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="hero__foto" src={srcFoto(foto.src)} alt={foto.alt} fetchPriority="high" decoding="async" />;
}
