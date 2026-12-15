// /fotos/<id>: las fotos que la cuenta sube en el backoffice. El sitio las pide al
// protocolo con su clave (el navegador nunca la ve) y las guarda un año: una foto
// nunca cambia, una foto nueva tiene otro id.
import { CLAVE_SITIO, urlFotoProtocolo } from "@/lib/contenido";

const TIPOS = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const url = urlFotoProtocolo((await params).id);
  if (!url) return new Response("No existe", { status: 404 });
  const res = await fetch(url, { headers: { "X-Site-Key": CLAVE_SITIO }, cache: "force-cache", signal: AbortSignal.timeout(8000) });
  const tipo = res.headers.get("content-type") || "";
  if (!res.ok || !TIPOS.has(tipo)) return new Response("No existe", { status: 404 });
  return new Response(await res.arrayBuffer(), {
    headers: {
      "Content-Type": tipo,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
