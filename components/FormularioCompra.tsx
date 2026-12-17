"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

// DEMOSTRACIÓN (solo versión de prueba): muestra cómo sería comprar una actividad en el sitio.
// Todo queda en el navegador: no se manda nada a ningún servidor, no se reserva y no se cobra.

type Actividad = {
  nombre: string;
  duracion: string;
  horarios: string[];
  cupo: number;
  precioAdulto: number;
  precioMenor: { precio: number; edades: string } | null;
  infantes: string;
  foto: { src: string; alt: string } | null;
};

const pesos = (n: number) => "$" + n.toLocaleString("es-AR");
const MAXIMO = 10; // personas por reserva
const DIAS_DE_VENTA = 60; // Kicket abre la venta hasta 60 días antes

function fechaLarga(iso: string) {
  const [a, m, d] = iso.split("-").map(Number);
  return new Date(a, m - 1, d).toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" });
}

function Cantidad({ id, valor, min, max, cambiar }: { id: string; valor: number; min: number; max: number; cambiar: (n: number) => void }) {
  return (
    <div className="cantidad">
      <button type="button" aria-label="Uno menos" disabled={valor <= min} onClick={() => cambiar(valor - 1)}>
        −
      </button>
      <output id={id} aria-live="polite">
        {valor}
      </output>
      <button type="button" aria-label="Uno más" disabled={valor >= max} onClick={() => cambiar(valor + 1)}>
        +
      </button>
    </div>
  );
}

export function FormularioCompra({
  actividad: a,
  encuentro,
  cancelacion,
  volver,
}: {
  actividad: Actividad;
  encuentro: string;
  cancelacion: string;
  volver: string;
}) {
  const [limites, setLimites] = useState<{ min: string; max: string } | null>(null);
  const [fecha, setFecha] = useState("");
  const [salida, setSalida] = useState(a.horarios.length === 1 ? a.horarios[0] : "");
  const [adultos, setAdultos] = useState(2);
  const [menores, setMenores] = useState(0);
  const [datos, setDatos] = useState({ nombre: "", apellido: "", email: "", telefono: "", notas: "" });
  const [lista, setLista] = useState(false);

  // Las fechas se calculan en el navegador: desde mañana y hasta 60 días.
  useEffect(() => {
    const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const hoy = new Date();
    const min = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + 1);
    const max = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + DIAS_DE_VENTA);
    setLimites({ min: iso(min), max: iso(max) });
  }, []);

  const personas = adultos + menores;
  const total = adultos * a.precioAdulto + menores * (a.precioMenor?.precio ?? 0);
  const campo = (k: keyof typeof datos) => ({
    value: datos[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setDatos({ ...datos, [k]: e.target.value }),
  });

  if (lista) {
    return (
      <div className="compra__lista" role="status">
        <p className="antetitulo">Demostración · no se reservó ni se cobró nada</p>
        <h2>Hasta acá llega la prueba</h2>
        <dl className="datos">
          <dt>Actividad</dt>
          <dd>{a.nombre}</dd>
          <dt>Cuándo</dt>
          <dd>
            {fechaLarga(fecha)}, {salida} h
          </dd>
          <dt>Personas</dt>
          <dd>
            {adultos} {adultos === 1 ? "adulto" : "adultos"}
            {menores > 0 ? ` y ${menores} ${menores === 1 ? "menor" : "menores"}` : ""}
          </dd>
          <dt>Total</dt>
          <dd>{pesos(total)}</dd>
          <dt>A nombre de</dt>
          <dd>
            {datos.nombre} {datos.apellido} · {datos.email}
          </dd>
        </dl>
        <h3>Cómo sigue cuando esté conectado</h3>
        <ol className="pasos">
          <li>Los lugares quedan retenidos 15 minutos mientras pagás.</li>
          <li>Pagás con Mercado Pago, en la cuenta del parador.</li>
          <li>Te llega un mail con el comprobante y el código QR para presentar en la recepción de 24.7 Aventura.</li>
        </ol>
        <div className="acciones">
          <button type="button" className="boton boton--borde" onClick={() => setLista(false)}>
            Volver al formulario
          </button>
          <Link className="boton boton--bosque" href={volver}>
            Ver las actividades
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      className="compra__grilla"
      onSubmit={(e) => {
        e.preventDefault();
        setLista(true);
        window.scrollTo({ top: 0 });
      }}
    >
      <div className="compra__pasos">
        <fieldset>
          <legend>1. Cuándo</legend>
          <label htmlFor="c-fecha">Fecha</label>
          <input id="c-fecha" type="date" required value={fecha} min={limites?.min} max={limites?.max} onChange={(e) => setFecha(e.target.value)} />
          <p className="compra__ayuda">Se puede reservar desde mañana y hasta {DIAS_DE_VENTA} días antes.</p>
          <p className="compra__etiqueta" id="c-salida">
            Salida
          </p>
          <div className="compra__salidas" role="radiogroup" aria-labelledby="c-salida">
            {a.horarios.map((h) => (
              <label key={h} className="chip-radio">
                <input type="radio" name="salida" value={h} required checked={salida === h} onChange={() => setSalida(h)} />
                <span>{h}</span>
              </label>
            ))}
          </div>
          <p className="compra__ayuda">Duración: {a.duracion}. Hasta {a.cupo} lugares por salida.</p>
        </fieldset>

        <fieldset>
          <legend>2. Quiénes vienen</legend>
          <div className="compra__fila">
            <label htmlFor="c-adultos">
              Adultos <small>{pesos(a.precioAdulto)} cada uno</small>
            </label>
            <Cantidad id="c-adultos" valor={adultos} min={1} max={MAXIMO - menores} cambiar={setAdultos} />
          </div>
          {a.precioMenor && (
            <div className="compra__fila">
              <label htmlFor="c-menores">
                Menores <small>{a.precioMenor.edades} · {pesos(a.precioMenor.precio)} cada uno</small>
              </label>
              <Cantidad id="c-menores" valor={menores} min={0} max={MAXIMO - adultos} cambiar={setMenores} />
            </div>
          )}
          <p className="compra__ayuda">
            {a.infantes} Hasta {MAXIMO} personas por reserva.
          </p>
        </fieldset>

        <fieldset>
          <legend>3. Tus datos</legend>
          <div className="compra__dos">
            <div>
              <label htmlFor="c-nombre">Nombre</label>
              <input id="c-nombre" type="text" required autoComplete="given-name" {...campo("nombre")} />
            </div>
            <div>
              <label htmlFor="c-apellido">Apellido</label>
              <input id="c-apellido" type="text" required autoComplete="family-name" {...campo("apellido")} />
            </div>
          </div>
          <label htmlFor="c-email">Email</label>
          <input id="c-email" type="email" required autoComplete="email" {...campo("email")} />
          <p className="compra__ayuda">Ahí llega el comprobante con el código QR.</p>
          <label htmlFor="c-telefono">
            Teléfono <small>opcional</small>
          </label>
          <input id="c-telefono" type="tel" autoComplete="tel" {...campo("telefono")} />
          <label htmlFor="c-notas">
            Algo que tengamos que saber <small>opcional</small>
          </label>
          <textarea id="c-notas" rows={3} {...campo("notas")} />
        </fieldset>
      </div>

      <aside className="compra__resumen" aria-label="Resumen de la reserva">
        {a.foto && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={a.foto.src} alt={a.foto.alt} />
        )}
        <h2>{a.nombre}</h2>
        <dl className="datos">
          <dt>Fecha</dt>
          <dd>{fecha ? fechaLarga(fecha) : "Elegí una fecha"}</dd>
          <dt>Salida</dt>
          <dd>{salida ? `${salida} h` : "Elegí un horario"}</dd>
          <dt>Personas</dt>
          <dd>{personas}</dd>
        </dl>
        <p className="compra__total">
          <span>Total</span>
          <strong>{pesos(total)}</strong>
        </p>
        <button type="submit" className="boton boton--ambar">
          Ir a pagar
        </button>
        <p className="compra__ayuda">{cancelacion}</p>
        <p className="compra__ayuda">{encuentro}</p>
      </aside>
    </form>
  );
}
