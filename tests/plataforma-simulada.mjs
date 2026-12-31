// Plataforma de mentira para probar los planes: responde como la lee lib/paginas-cuenta-remotas.ts.
//   node tests/plataforma-simulada.mjs [plan.json ...]
// El sitio se levanta apuntando acá, con valores de prueba en la línea de comando (nunca en un .env):
//   ACCOUNT_PAGES_API_URL=http://127.0.0.1:3390 ACCOUNT_PAGES_TENANT=prueba ACCOUNT_PAGES_READ_SECRET=secreto-de-prueba pnpm start -p 3300
import { readFileSync } from "node:fs"
import { createServer } from "node:http"

const PROPIAS = ["plan-valido.json", "plan-con-graficos.json"].map((f) => new URL(`./fixtures/${f}`, import.meta.url))
const planes = new Map(
  [...PROPIAS, ...process.argv.slice(2)].map((f) => {
    const plan = JSON.parse(readFileSync(f, "utf8"))
    return [plan.slug, plan]
  }),
)

// Los bordes de los dibujos, armados sobre la fixture: una barra en 100, otra en 0 y un valor que baja.
const bordes = structuredClone(planes.get("seguros-ejemplo-4h9p"))
bordes.slug = "bordes-ejemplo"
const [barras, cambio] = bordes.industria.adopcion.map((d) => d.grafico)
barras.items[0].valor = 100
barras.items[1].valor = 0
cambio.antes.valor = 44
cambio.ahora.valor = 13
planes.set(bordes.slug, bordes)

createServer((req, res) => {
  const slug = req.url.match(/^\/api\/public\/account-pages\/[^/]+\/([^/?]+)$/)?.[1]
  const plan = planes.get(slug)
  res.writeHead(plan ? 200 : 404, { "Content-Type": "application/json" })
  res.end(plan ? JSON.stringify({ contractVersion: 2, language: plan.idioma, content: plan }) : "{}")
}).listen(3390, "127.0.0.1", () => console.log("plataforma simulada en http://127.0.0.1:3390"))
