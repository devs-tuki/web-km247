import { contenido } from "@/lib/contenido";
import { metadatos } from "@/lib/seo";
import { schemaMigas } from "@/lib/schema";
import { vigente } from "@/lib/formato";
import { JsonLd } from "@/components/JsonLd";
import { HeroInterior } from "@/components/Hero";
import { Revisar } from "@/components/Pendiente";
import { Acciones } from "@/components/Acciones";
import type { Beneficio } from "@/content/tipos";

export async function generateMetadata() {
  return metadatos("pasaporte");
}

function Beneficios({ lista }: { lista: Beneficio[] }) {
  return (
    <div className="grilla grilla--2">
      {lista
        .filter((b) => vigente(b))
        .map((b) => (
          <article key={b.titulo} className="tarjeta">
            <p className="icono-km">{b.vigencia}</p>
            <h3>{b.titulo}</h3>
            <p>{b.texto}</p>
            {b.revisar && <Revisar>{b.revisar}</Revisar>}
          </article>
        ))}
    </div>
  );
}

export default async function PaginaPasaporte() {
  const c = await contenido();
  const { pasaporte, paginas } = c;
  const p = paginas.pasaporte;
  return (
    <>
      <JsonLd datos={schemaMigas(c, "pasaporte")} />
      <HeroInterior miga={p.menu} antetitulo="Billetera virtual" titulo={p.h1} foto={p.foto} bajada={pasaporte.enUnaLinea}>
        <div className="acciones">
          <a className="boton boton--ambar" href={pasaporte.billetera} target="_blank" rel="noopener">
            Entrar a mi billetera
          </a>
        </div>
        <p style={{ fontSize: "0.9rem", color: "var(--liquen)", marginTop: "1rem" }}>{pasaporte.instagram}</p>
      </HeroInterior>

      <section className="seccion">
        <div className="contenedor dos-columnas">
          <div>
            <h2>Qué podés hacer</h2>
            <ul className="lista-check">
              {pasaporte.funciones.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Explorador</h2>
            <p>{pasaporte.explorador.texto}</p>
          </div>
        </div>
        <div className="contenedor" style={{ marginTop: "1.5rem" }}>
          <Beneficios lista={pasaporte.explorador.beneficios} />
        </div>
      </section>

      <section className="seccion seccion--crema" id="residentes">
        <div className="contenedor">
          <p className="antetitulo">Si vivís en Bariloche</p>
          <h2>Residentes</h2>
          <p className="prosa">{pasaporte.residente.texto}</p>
          <Beneficios lista={pasaporte.residente.beneficios} />
          <div className="acciones">
            <a className="boton boton--bosque" href={pasaporte.registro} target="_blank" rel="noopener">
              Activá tu pasaporte de residente
            </a>
          </div>
          <Revisar>
            el alta de residentes hoy es un formulario de Bitrix24. En la etapa 2 pasa a un formulario del sitio que carga
            el pedido en el CRM de 24/7. El beneficio de otoño (30 % en pintas) está apagado hasta que confirmen si va.
          </Revisar>
        </div>
      </section>
      <Acciones />
    </>
  );
}
