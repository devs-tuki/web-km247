import Link from "next/link";
import type { Bloque } from "@/content/tipos";
import { srcFoto } from "@/lib/formato";

export function Bloques({ bloques }: { bloques: Bloque[] }) {
  return (
    <>
      {bloques.map((b, i) => (
        <section key={i} className="bloque">
          {b.titulo && <h2>{b.titulo}</h2>}
          {b.foto && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="bloque__foto" src={srcFoto(b.foto.src)} alt={b.foto.alt} loading="lazy" decoding="async" />
          )}
          {b.parrafos.map((t, n) => (
            <p key={n}>{t}</p>
          ))}
          {b.boton &&
            (b.boton.href.startsWith("/") ? (
              <Link className="boton boton--bosque" href={b.boton.href}>
                {b.boton.texto}
              </Link>
            ) : (
              <a className="boton boton--bosque" href={b.boton.href} target="_blank" rel="noopener">
                {b.boton.texto}
              </a>
            ))}
        </section>
      ))}
    </>
  );
}
