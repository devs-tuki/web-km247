// Arma el JSON del contenido con la forma que guarda el protocolo (§50): es la
// versión 1 que el equipo de Tuki carga en el backoffice ("Sitio web").
// Uso: npm run exportar > contenido.json
import { contenidoLocal } from "../content/local";

process.stdout.write(JSON.stringify(contenidoLocal, null, 2) + "\n");
