import { VERSION_PRUEBA } from "@/lib/config";

export function AvisoPrueba() {
  if (!VERSION_PRUEBA) return null;
  return (
    <div className="aviso-prueba" role="note">
      Versión de prueba para revisar diseño y textos. No está publicada en buscadores. Lo marcado como{" "}
      <span className="pendiente">a confirmar</span> es un dato que falta.
    </div>
  );
}
