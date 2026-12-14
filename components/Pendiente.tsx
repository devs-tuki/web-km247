import { VERSION_PRUEBA } from "@/lib/config";

/** Marca un dato que falta. Solo se ve en la versión de prueba. */
export function Pendiente({ que, nota }: { que?: string; nota?: string }) {
  if (!VERSION_PRUEBA) return null;
  return (
    <span className="pendiente" title={nota}>
      {que ? `${que}: a confirmar` : "a confirmar"}
    </span>
  );
}

/** Nota para 24/7 sobre un texto a revisar. Solo en la versión de prueba. */
export function Revisar({ children }: { children: React.ReactNode }) {
  if (!VERSION_PRUEBA) return null;
  return <p className="revisar">Para revisar con 24/7: {children}</p>;
}
