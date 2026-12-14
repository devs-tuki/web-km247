// Revisa reglas del contenido antes de publicar: largo de títulos y descripciones,
// H1 únicos y nada de rayas (—) en los textos.
import { readFileSync } from "node:fs";
import { paginas } from "../content/sitio";

let errores = 0;
const titulos = new Set<string>();
for (const [clave, p] of Object.entries(paginas)) {
  const d = p.descripcion.length;
  if (d < 140 || d > 160) {
    console.log(`✗ ${clave}: descripción de ${d} caracteres (140 a 160)`);
    errores++;
  }
  const t = p.ruta === "/" ? p.titulo : `${p.titulo} · KM 24.7 Bariloche`;
  if (t.length > 62) {
    console.log(`✗ ${clave}: título de ${t.length} caracteres`);
    errores++;
  }
  if (titulos.has(t)) {
    console.log(`✗ ${clave}: título repetido`);
    errores++;
  }
  titulos.add(t);
}
const texto = readFileSync(new URL("../content/sitio.ts", import.meta.url), "utf8");
if (texto.includes("—")) {
  console.log("✗ hay rayas (—) en el contenido: usar coma");
  errores++;
}
console.log(errores ? `${errores} problema(s)` : "Contenido OK");
process.exit(errores ? 1 : 0);
