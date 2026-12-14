export function Logo() {
  return (
    <span className="logo" aria-hidden="true">
      <svg viewBox="0 0 40 40" width="36" height="36">
        <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 27 L14 17 L19 22 L25 12 L34 27 Z" fill="currentColor" opacity=".9" />
        <path d="M6 30 Q13 28 20 30 T34 30" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <span className="logo__texto">
        <span className="logo__km">KM 24.7</span>
        <span className="logo__marca">Cervecería Patagonia</span>
      </span>
    </span>
  );
}
