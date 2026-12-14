# Web KM 24.7 Cervecería Patagonia

Sitio nuevo de patagoniabariloche.com, hecho por Tuki. Next.js con todas las páginas generadas en el servidor: el texto viene dentro del HTML, que es lo que leen Google y los asistentes.

## Etapa 1 (esta)

- Las 11 páginas del mapa del sitio, con el contenido de la web actual corregido según el análisis de SEO, GEO y UX/UI.
- Todo el contenido está en un solo archivo: `content/sitio.ts`. Un valor `null` es un dato que falta: en la versión de prueba se ve como "a confirmar".
- Cada nota, beneficio, actividad o plato tiene `publicado` (y fechas opcionales). Apagar no borra.
- Publicado en Vercel sin indexar.

En la etapa 2 los datos pasan al protocolo y se editan desde la pestaña Web del backoffice de Tuki. La carta y los precios salen de Kicket; las actividades, del protocolo.

## Páginas propias y novedades

- **Novedades** (`notas` en `content/sitio.ts`): cada nota tiene su dirección en `/novedades/<slug>/`, con título, descripción y fecha. Las del Jardín también aparecen en `/jardin-botanico/`.
- **Páginas propias** (`paginasPropias`): las crea 24/7 desde una plantilla fija (título, bajada y bloques de texto, foto y botón) en `/<slug>/`. Hasta 2 pueden ir al menú (`MAXIMO_PESTANAS_PROPIAS`); las demás van al pie. Una promoción lleva fecha de fin y se apaga sola. La dirección no puede repetir una que usa el sitio (`SLUGS_RESERVADOS`).
- `ejemplo-promocion` es una página de muestra: solo existe en la versión de prueba.
- `npm run check` controla largos, direcciones, fotos con texto alternativo y el máximo de pestañas.

## Variables de entorno (Vercel)

| Variable | Valor | Para qué |
|---|---|---|
| `SITIO_URL` | `https://patagoniabariloche.com` | Dirección canónica, sitemap y datos estructurados |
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
