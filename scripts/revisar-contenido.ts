// Revisa las reglas del contenido antes de publicar. En la etapa 2 estas mismas
// reglas las aplica el backoffice al guardar.
import { readFileSync } from "node:fs";
import { MAXIMO_PESTANAS_PROPIAS, SLUGS_RESERVADOS, carta, notas, paginas, paginasPropias, tienda } from "../content/sitio";
import { puntosQr } from "../content/qr";

let errores = 0;
const error = (m: string) => {
  console.log("✗ " + m);
  errores++;
};
const largoDescripcion = (quien: string, d: string) => {
  if (d.length < 140 || d.length > 160) error(`${quien}: descripción de ${d.length} caracteres (140 a 160)`);
};
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const titulos = new Set<string>();
for (const [clave, p] of Object.entries(paginas)) {
  largoDescripcion(clave, p.descripcion);
  const t = p.ruta === "/" ? p.titulo : `${p.titulo} · KM 24.7 Bariloche`;
  if (t.length > 62) error(`${clave}: título de ${t.length} caracteres`);
  if (titulos.has(t)) error(`${clave}: título repetido`);
  titulos.add(t);
}

const puntos = new Set<string>();
for (const p of puntosQr) {
  const quien = `cartel QR "${p.punto}"`;
  if (!SLUG.test(p.punto)) error(`${quien}: la dirección solo lleva minúsculas, números y guiones`);
  if (puntos.has(p.punto)) error(`${quien}: dirección repetida`);
  puntos.add(p.punto);
  if (p.preguntas.length < 1 || p.preguntas.length > 4) error(`${quien}: van de 1 a 4 preguntas`);
  if (new Set(p.preguntas).size !== p.preguntas.length) error(`${quien}: pregunta repetida`);
  for (const q of p.preguntas) if (q.length > 60) error(`${quien}: pregunta de más de 60 caracteres`);
}

const slugs = new Set<string>();
for (const p of paginasPropias) {
  const quien = `página propia "${p.slug}"`;
  if (!SLUG.test(p.slug)) error(`${quien}: la dirección solo lleva minúsculas, números y guiones`);
  if (SLUGS_RESERVADOS.includes(p.slug)) error(`${quien}: la dirección ya la usa el sitio`);
  if (slugs.has(p.slug)) error(`${quien}: dirección repetida`);
  slugs.add(p.slug);
  largoDescripcion(quien, p.descripcion);
  if (`${p.titulo} · KM 24.7 Bariloche`.length > 62) error(`${quien}: título demasiado largo`);
  if (p.menu.length > 20) error(`${quien}: el nombre en el menú pasa de 20 caracteres`);
  if (p.tipo === "promocion" && !p.hasta && !p.ejemplo) error(`${quien}: una promoción necesita fecha de fin`);
  for (const b of p.bloques) if (b.foto && !b.foto.alt.trim()) error(`${quien}: foto sin texto alternativo`);
}
const enMenu = paginasPropias.filter((p) => p.publicado && p.enMenu).length;
if (enMenu > MAXIMO_PESTANAS_PROPIAS) error(`hay ${enMenu} páginas propias en el menú (máximo ${MAXIMO_PESTANAS_PROPIAS})`);

const slugsNotas = new Set<string>();
for (const n of notas) {
  const quien = `nota "${n.slug}"`;
  if (!SLUG.test(n.slug)) error(`${quien}: dirección inválida`);
  if (slugsNotas.has(n.slug)) error(`${quien}: dirección repetida`);
  slugsNotas.add(n.slug);
  largoDescripcion(quien, n.descripcion);
  if (!/^\d{4}-\d{2}(-\d{2})?$/.test(n.fecha)) error(`${quien}: fecha inválida`);
  for (const b of n.bloques) if (b.foto && !b.foto.alt.trim()) error(`${quien}: foto sin texto alternativo`);
}

// La carta siempre muestra el signo $ (Carlos, 14-dic): un precio sin monto con $ no es un precio.
for (const s of carta)
  for (const i of s.items)
    if (i.precio && !/\$\d/.test(i.precio)) error(`carta, "${i.nombre}": el precio va con $ (por ejemplo $12.000)`);
for (const x of tienda.productos)
  if (x.precio && !/\$\d/.test(x.precio)) error(`tienda, "${x.nombre}": el precio va con $ (por ejemplo $12.000)`);

const texto = readFileSync(new URL("../content/sitio.ts", import.meta.url), "utf8");
if (texto.includes("—")) error("hay rayas (—) en el contenido: usar coma");

console.log(errores ? `${errores} problema(s)` : "Contenido OK");
process.exit(errores ? 1 : 0);
