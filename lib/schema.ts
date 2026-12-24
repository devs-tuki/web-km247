// Datos estructurados (JSON-LD) generados a partir del contenido.
// Regla: nunca se carga a mano; si cambia un dato, cambia acá solo.
import type { Contenido } from "./contenido";
import { SITIO_URL } from "./config";
import { vigente } from "./formato";

const ID_LUGAR = `${SITIO_URL}/#lugar`;
const ID_WEB = `${SITIO_URL}/#web`;

function direccion(lugar: Contenido["lugar"]) {
  return {
    "@type": "PostalAddress",
    streetAddress: lugar.direccion.calle,
    addressLocality: lugar.direccion.localidad,
    addressRegion: lugar.direccion.region,
    ...(lugar.direccion.codigoPostal ? { postalCode: lugar.direccion.codigoPostal } : {}),
    addressCountry: lugar.direccion.pais,
  };
}

function horarios(lugar: Contenido["lugar"]) {
  if (!lugar.horarios) return undefined;
  const dias = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return lugar.horarios.flatMap((t) =>
    t.dias.map((d) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: dias[d.dia],
      opens: d.abre,
      closes: d.cierra === "24:00" ? "00:00" : d.cierra,
    })),
  );
}

export function schemaLugar(c: Contenido) {
  const { lugar } = c;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Brewery",
        "@id": ID_LUGAR,
        name: lugar.nombre,
        description: lugar.frase,
        url: `${SITIO_URL}/`,
        image: `${SITIO_URL}/og.png`,
        address: direccion(lugar),
        geo: { "@type": "GeoCoordinates", latitude: lugar.geo.lat, longitude: lugar.geo.lng },
        hasMap: `https://www.google.com/maps/search/?api=1&query=${lugar.geo.lat},${lugar.geo.lng}`,
        ...(lugar.telefono ? { telephone: lugar.telefono } : {}),
        ...(lugar.email ? { email: lugar.email } : {}),
        ...(horarios(lugar) ? { openingHoursSpecification: horarios(lugar) } : {}),
        servesCuisine: lugar.cocina,
        priceRange: lugar.rangoPrecios,
        ...(c.paginas.carta.publicado === false ? {} : { hasMenu: `${SITIO_URL}/carta/` }),
        acceptsReservations: true,
        brand: { "@type": "Brand", name: lugar.marca.nombre, sameAs: lugar.marca.wikidata },
        sameAs: lugar.redes.map((r) => r.href),
        containsPlace: { "@id": `${SITIO_URL}/jardin-botanico/#jardin` },
      },
      {
        "@type": "WebSite",
        "@id": ID_WEB,
        url: `${SITIO_URL}/`,
        name: lugar.nombre,
        inLanguage: "es-AR",
        publisher: { "@id": ID_LUGAR },
      },
    ],
  };
}

function precioNumero(p?: string | null) {
  if (!p) return undefined;
  const m = p.match(/\$\s?([\d.]+)/);
  return m ? m[1].replace(/\./g, "") : undefined;
}

export function schemaCarta(c: Contenido) {
  const { carta, lugar } = c;
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${SITIO_URL}/carta/#carta`,
    name: `Carta de ${lugar.nombre}`,
    inLanguage: "es-AR",
    hasMenuSection: carta.secciones
      .filter((s) => s.publicado)
      .map((s) => ({
        "@type": "MenuSection",
        name: s.nombre,
        hasMenuItem: s.items
          .filter((i) => i.publicado)
          .map((i) => {
            const precio = precioNumero(i.precio);
            return {
              "@type": "MenuItem",
              name: i.nombre,
              ...(i.detalle ? { description: i.detalle } : {}),
              ...(i.sinTacc ? { suitableForDiet: "https://schema.org/GlutenFreeDiet" } : {}),
              ...(precio
                ? { offers: { "@type": "Offer", price: precio, priceCurrency: "ARS" } }
                : {}),
            };
          }),
      })),
  };
}

export function schemaTour(c: Contenido) {
  const { tour } = c;
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "@id": `${SITIO_URL}/tour-cervecero/#tour`,
    name: "Tour cervecero",
    description: tour.intro,
    provider: { "@id": ID_LUGAR },
    itinerary: { "@id": ID_LUGAR },
    offers: tour.formatos
      .filter((f) => vigente(f))
      .map((f) => {
        const precio = precioNumero(f.precio);
        return {
          "@type": "Offer",
          name: f.nombre,
          description: f.descripcion,
          ...(precio ? { price: precio, priceCurrency: "ARS" } : {}),
        };
      }),
  };
}

export function schemaActividades(c: Contenido) {
  const { experiencias } = c;
  return {
    "@context": "https://schema.org",
    "@graph": experiencias
      .filter((e) => vigente(e))
      .map((e) => ({
        "@type": "TouristTrip",
        "@id": `${SITIO_URL}/actividades/#${e.id}`,
        name: e.nombre,
        description: e.descripcion,
        touristType: e.categoria === "navegacion" ? "Navegación" : e.categoria === "bici" ? "Bicicleta" : e.categoria === "escalada" ? "Escalada" : "Programa combinado",
        provider: { "@type": "Organization", name: "24.7 Aventura", parentOrganization: { "@id": ID_LUGAR } },
        itinerary: { "@id": ID_LUGAR },
        offers: [
          {
            "@type": "Offer",
            name: "Adulto",
            price: String(e.precioAdulto),
            priceCurrency: "ARS",
          },
          ...(e.precioMenor
            ? [{ "@type": "Offer", name: `Menores ${e.precioMenor.edades}`, price: String(e.precioMenor.precio), priceCurrency: "ARS" }]
            : []),
        ],
      })),
  };
}

export function schemaJardin(c: Contenido) {
  const { jardin, lugar } = c;
  return {
    "@context": "https://schema.org",
    "@type": ["TouristAttraction", "Park"],
    "@id": `${SITIO_URL}/jardin-botanico/#jardin`,
    name: `Jardín Botánico de ${lugar.nombre}`,
    description: `${jardin.credencial} ${jardin.mision}`,
    url: `${SITIO_URL}/jardin-botanico/`,
    email: jardin.email,
    address: direccion(lugar),
    geo: { "@type": "GeoCoordinates", latitude: lugar.geo.lat, longitude: lugar.geo.lng },
    containedInPlace: { "@id": ID_LUGAR },
    memberOf: { "@type": "Organization", name: "Red Argentina de Jardines Botánicos" },
  };
}

export function schemaPreguntas(c: Contenido) {
  const { preguntas } = c;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas
      .filter((p) => vigente(p) && p.respuesta)
      .map((p) => ({
        "@type": "Question",
        name: p.pregunta,
        acceptedAnswer: { "@type": "Answer", text: p.respuesta },
      })),
  };
}

export function schemaMigas(c: Contenido, clave: string) {
  const p = c.paginas[clave];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITIO_URL}/` },
      { "@type": "ListItem", position: 2, name: p.menu, item: `${SITIO_URL}${p.ruta}` },
    ],
  };
}
