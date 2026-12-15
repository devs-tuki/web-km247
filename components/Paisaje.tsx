/** Línea de cerros (decorativa): se ve arriba de una página mientras no tenga foto. */
export function Paisaje() {
  return (
    <svg className="hero__paisaje" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path
        d="M0 150 L120 100 L190 130 L300 50 L380 110 L470 75 L560 130 L660 40 L760 120 L850 85 L960 140 L1060 60 L1150 115 L1250 80 L1350 130 L1440 100"
        fill="none"
        stroke="#fff"
        strokeOpacity=".12"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M0 180 L90 155 L170 175 L260 140 L360 170 L450 150 L560 178 L650 145 L760 175 L860 155 L960 180 L1080 148 L1180 176 L1290 152 L1440 174"
        fill="none"
        stroke="#fff"
        strokeOpacity=".07"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
