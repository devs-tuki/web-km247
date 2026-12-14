import Link from "next/link";

export default function NoEncontrada() {
  return (
    <section className="seccion">
      <div className="contenedor prosa">
        <h1>No encontramos esta página</h1>
        <p>Puede que la dirección haya cambiado con la web nueva.</p>
        <div className="acciones">
          <Link className="boton boton--bosque" href="/">
            Ir al inicio
          </Link>
          <Link className="boton boton--borde" href="/carta/">
            Ver la carta
          </Link>
        </div>
      </div>
    </section>
  );
}
