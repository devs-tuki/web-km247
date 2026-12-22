# Web KM 24.7 Cervecería Patagonia

Sitio nuevo de patagoniabariloche.com, hecho por Tuki. Next.js con todas las páginas generadas en el servidor: el texto viene dentro del HTML, que es lo que leen Google y los asistentes.

## De dónde sale el contenido

- **Conectado** (`TUKI_SITE_API` y `TUKI_SITE_KEY` cargadas en Vercel): del protocolo de Tuki. 24/7 lo edita en el backoffice, pestaña **Sitio web**, y cada publicación es una versión nueva. El sitio vuelve a leer el contenido cada 30 segundos como máximo (`lib/contenido.ts`): lo publicado se ve en menos de un minuto, sin volver a desplegar. Una novedad o página propia nueva existe apenas se publica. Si el protocolo no responde, se sigue mostrando la última versión buena.
- **Sin conexión** (desarrollo, o antes de cargar las variables): del archivo `content/sitio.ts`.
- Las fotos que sube la cuenta se sirven en `/fotos/<id>/`: el sitio las pide al protocolo con su clave (el navegador nunca la ve) y se guardan un año.
- `npm run exportar > contenido.json` arma desde el archivo la versión 1 que el equipo de Tuki carga en el backoffice.
- La **carta** (`/carta/`, la que abre el QR de las mesas) es de 24/7, precios incluidos: la carga en el backoffice a mano o subiendo el PDF o una foto (la lectura propone, 24/7 revisa y publica). Arranca directo en las secciones y el filtro de alérgenos.

## Etapa 1

- Las 11 páginas del mapa del sitio, con el contenido de la web actual corregido según el análisis de SEO, GEO y UX/UI.
- Todo el contenido está en un solo archivo: `content/sitio.ts`. Un valor `null` es un dato que falta: en la versión de prueba se ve como "a confirmar".
- Cada nota, beneficio, actividad o plato tiene `publicado` (y fechas opcionales). Apagar no borra.
- Publicado en Vercel sin indexar.

Desde la etapa 2 los datos viven en el protocolo y se editan desde la pestaña Sitio web del backoffice (ver arriba). El nombre y el precio de las actividades y del tour los pone Tuki.

## Páginas propias y novedades

- **Novedades** (`notas` en `content/sitio.ts`): cada nota tiene su dirección en `/novedades/<slug>/`, con título, descripción y fecha. Las del Jardín también aparecen en `/jardin-botanico/`.
- **Páginas propias** (`paginasPropias`): las crea 24/7 desde una plantilla fija (título, bajada y bloques de texto, foto y botón) en `/<slug>/`. Hasta 2 pueden ir al menú (`MAXIMO_PESTANAS_PROPIAS`); las demás van al pie. Una promoción lleva fecha de fin y se apaga sola. La dirección no puede repetir una que usa el sitio (`SLUGS_RESERVADOS`).
- `ejemplo-promocion` es una página de muestra: solo existe en la versión de prueba.
- `npm run check` controla largos, direcciones, fotos con texto alternativo y el máximo de pestañas.

## Carteles con QR

Cada punto del parador tiene su página en `/qr/<punto>/` (`entrada`, `muelle`, `mesas`, `bicis`), con una frase y preguntas que abren a Malta ya enviadas. Se editan en `content/qr.ts`.

- El QR solo lleva la dirección: los textos se cambian sin reimprimir. El `punto` no se cambia una vez impreso.
- `components/PreguntasMalta.tsx` escribe en la caja del widget de Tuki y la envía, porque el widget todavía no tiene una función propia para eso. Si cambia el armado interno del widget (`.log .msg`, `.form textarea`), hay que revisarlo.
- Si el chat no carga, la pregunta va por WhatsApp.
- Las visitas se ven por página en Vercel Analytics, y cada toque como el evento `qr_pregunta`.
- Etapa siguiente, en el protocolo: que 24/7 las edite en el backoffice, que Malta sepa en qué punto está la persona y que se midan las reservas por cartel.

## Variables de entorno (Vercel)

| Variable | Valor | Para qué |
|---|---|---|
| `SITIO_URL` | `https://patagoniabariloche.com` | Dirección canónica, sitemap y datos estructurados |
| `TUKI_SITE_API` | `https://<api del protocolo>/site` | Desde dónde lee el contenido. Sin cargar: usa el archivo |
| `TUKI_SITE_KEY` | la clave `sk_...` (backoffice → Sitio web → Resumen, solo equipo Tuki; o `manage_stores.py show-site`) | La clave del sitio. Secreta: solo en Vercel, nunca en el código |
| `SITIO_INDEXAR` | sin cargar | Mientras no esté cargada en `si`: `noindex` en todas las páginas, `robots.txt` bloquea todo y se ven los datos a confirmar. Se pone en `si` solo el día del lanzamiento, con el dominio definitivo |

## Qué maneja Tuki (fijo)

- Títulos y descripciones con plantilla (`content/sitio.ts`, bloque `paginas`; `npm run check` revisa los largos).
- Datos estructurados generados del contenido (`lib/schema.ts`): Brewery, WebSite, Menu, TouristTrip y Offer, TouristAttraction, FAQPage y BreadcrumbList.
- `sitemap.xml`, `robots.txt` y redirecciones 301 de las URLs viejas (`redirecciones` en `content/sitio.ts`).
- Clics en Reservar (por tipo), WhatsApp y Cómo llegar, como eventos de Vercel Analytics (`data-evento`).

## Desarrollo

```bash
npm install
npm run check   # reglas del contenido
npm run dev
```
