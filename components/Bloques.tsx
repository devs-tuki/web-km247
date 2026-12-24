import Link from "next/link";
import type { Bloque, Enlace, Foto as DatosFoto } from "@/content/tipos";
import { Foto } from "./Foto";
import { FormularioBitrix } from "./FormularioBitrix";

/** Los bloques de una página propia o una nota: cada uno con la forma que eligió la cuenta. */
export function Bloques({ bloques }: { bloques: Bloque[] }) {
  return (
    <>
      {bloques.map((b, i) => (
        <UnBloque key={i} b={b} />
      ))}
    </>
  );
}

function UnBloque({ b }: { b: Bloque }) {
  const forma = b.forma ?? "texto";
  const texto = (
    <>
      {b.titulo && <h2>{b.titulo}</h2>}
      {b.parrafos.filter((t) => t.trim()).map((t, n) => (
        <p key={n}>{t}</p>
      ))}
    </>
  );
  if (forma === "foto-derecha" || forma === "foto-izquierda")
    return (
      <section className={`bloque bloque--${forma}`}>
        <div className="bloque__texto">
          {texto}
          <Boton enlace={b.boton} />
        </div>
        <Foto foto={b.foto} clase="bloque__lado" />
      </section>
    );
  if (forma === "tarjetas")
    return (
      <section className="bloque">
        <div className="prosa">{texto}</div>
        <div className={`grilla grilla--${(b.tarjetas?.length ?? 0) % 3 === 0 ? 3 : 2}`}>
          {(b.tarjetas ?? []).map((t, n) => (
            <article key={n} className="tarjeta">
              <Foto foto={t.foto} />
              <h3>{t.titulo}</h3>
              {t.texto && <p>{t.texto}</p>}
              <Boton enlace={t.boton} />
            </article>
          ))}
        </div>
        <Boton enlace={b.boton} />
      </section>
    );
  if (forma === "galeria")
    return (
      <section className="bloque">
        <div className="prosa">{texto}</div>
        <div className="bloque__galeria">
          {(b.fotos ?? []).map((f: DatosFoto, n) => (
            <Foto key={n} foto={f} clase="bloque__foto-galeria" />
          ))}
        </div>
        <Boton enlace={b.boton} />
      </section>
    );
  if (forma === "formulario")
    return (
      <section className="bloque">
        <div className="prosa">{texto}</div>
        {b.formulario && <FormularioBitrix {...b.formulario} />}
        <Boton enlace={b.boton} />
      </section>
    );
  if (forma === "destacado")
    return (
      <section className="bloque bloque--destacado">
        {texto}
        <Boton enlace={b.boton} />
      </section>
    );
  if (forma === "foto-ancha")
    return (
      <section className="bloque">
        <Foto foto={b.foto} clase="bloque__ancha" />
        <div className="prosa">
          {texto}
          <Boton enlace={b.boton} />
        </div>
      </section>
    );
  return (
    <section className="bloque prosa">
      {b.titulo && <h2>{b.titulo}</h2>}
      <Foto foto={b.foto} clase="bloque__foto" />
      {b.parrafos.map((t, n) => (
        <p key={n}>{t}</p>
      ))}
      <Boton enlace={b.boton} />
    </section>
  );
}

function Boton({ enlace }: { enlace?: Enlace | null }) {
  if (!enlace) return null;
  return enlace.href.startsWith("/") ? (
    <Link className="boton boton--bosque" href={enlace.href}>
      {enlace.texto}
    </Link>
  ) : (
    <a className="boton boton--bosque" href={enlace.href} target="_blank" rel="noopener">
      {enlace.texto}
    </a>
  );
}
