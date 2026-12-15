// PROVISORIO: logo dibujado a mano para respetar la forma del actual (montaña, "PATAGONIA", "CERVEZA").
// Patagonia es una marca de Cervecería y Maltería Quilmes (AB InBev): cuando Heber mande el original
// en vector (versión blanca y verde), se reemplaza este dibujo por el archivo de la marca.
// Toma el color del texto de donde esté (blanco sobre el verde, verde sobre la barra blanca);
// "CERVEZA" usa --logo-acento (dorado sobre la barra blanca, como en el sitio actual).
export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 180 70" role="img" aria-hidden="true" focusable="false">
      <path
        d="M42 25 L70 9 L80 15 L91 4 L104 14 L113 9 L139 25 M58 25 L72 16 L80 21 L91 11 L102 20 L111 16 L124 25"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="miter"
        strokeLinecap="square"
      />
      <text
        x="90"
        y="55"
        textAnchor="middle"
        textLength="172"
        lengthAdjust="spacingAndGlyphs"
        fill="currentColor"
        fontFamily="var(--titulos)"
        fontWeight="900"
        fontSize="29"
      >
        PATAGONIA
      </text>
      <text
        className="logo__cerveza"
        x="90"
        y="67"
        textAnchor="middle"
        textLength="58"
        lengthAdjust="spacing"
        fontFamily="var(--titulos)"
        fontWeight="700"
        fontSize="7.5"
      >
        CERVEZA
      </text>
    </svg>
  );
}
