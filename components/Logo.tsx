// El logo oficial en vector, tomado del Brandbook de Cerveza Patagonia que pasó 24/7 (24-dic-2026, p. 88 y 107).
// Van las dos versiones que permite el manual: blanca sobre el verde, y Verde Patagonia con "CERVEZA" en
// Amarillo Amanecer cuando la barra se pone blanca (globals.css). Ancho mínimo en pantalla: 100 px.
export function Logo() {
  return (
    <span className="logo" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo__img logo__img--blanco" src="/logo-blanco.svg" alt="" width={760} height={297} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo__img logo__img--verde" src="/logo-verde.svg" alt="" width={760} height={297} loading="lazy" />
    </span>
  );
}
