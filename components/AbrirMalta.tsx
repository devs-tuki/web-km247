"use client";

/** Un botón que abre el chat de Malta. Si el chat todavía no cargó, no hace nada. */
export function AbrirMalta({ clase, children }: { clase?: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      className={clase}
      data-evento="malta"
      onClick={() => (window as unknown as { TukiWidget?: { open: () => void } }).TukiWidget?.open()}
    >
      {children}
    </button>
  );
}
