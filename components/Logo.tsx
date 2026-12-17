// PROVISORIO: el logo de la marca tomado del sitio actual (Bitrix24), en PNG de baja resolución.
// Patagonia es una marca de Cervecería y Maltería Quilmes (AB InBev): cuando Heber mande el original
// en vector (versión blanca y verde) se reemplazan public/logo-blanco.png y public/logo-verde.png.
// Van las dos versiones: la blanca sobre el verde y la verde cuando la barra se pone blanca (globals.css).
export function Logo() {
  return (
    <span className="logo" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo__img logo__img--blanco" src="/logo-blanco.png" alt="" width={320} height={124} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo__img logo__img--verde" src="/logo-verde.png" alt="" width={685} height={264} loading="lazy" />
    </span>
  );
}
