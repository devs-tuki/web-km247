import Link from "next/link";
import { contenido } from "@/lib/contenido";
import { rutaOculta } from "@/lib/ocultas";

export default async function NoEncontrada() {
  const c = await contenido();
  return (
    <section className="seccion">
      <div className="contenedor prosa">
        <h1>No encontramos esta página</h1>
        <p>Puede que la dirección haya cambiado o que la página ya no esté disponible.</p>
        <div className="acciones">
          <Link className="boton boton--bosque" href="/">
            Ir al inicio
          </Link>
          {!rutaOculta(c, "/carta/") && (
            <Link className="boton boton--borde" href="/carta/">
              Ver la carta
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
