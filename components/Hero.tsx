import Link from "next/link";
import { Paisaje } from "./Paisaje";

export function HeroInterior({
  antetitulo,
  titulo,
  bajada,
  miga,
  children,
}: {
  antetitulo?: string;
  titulo: string;
  bajada?: string;
  miga: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="hero hero--interior">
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
      <Paisaje />
    </section>
  );
}
