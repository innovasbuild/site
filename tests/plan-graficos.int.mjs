// Tests de integración del plan con gráficos, contra el sitio corriendo con la plataforma simulada
// (ver tests/plataforma-simulada.mjs): BASE_URL=http://localhost:3300 pnpm test:plan
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const base = process.env.BASE_URL ?? "http://localhost:3300"
const fixture = (f) => JSON.parse(readFileSync(new URL(`./fixtures/${f}`, import.meta.url), "utf8"))

async function abrir(plan) {
  const res = await fetch(`${base}/central-ia/presentacion/${plan.slug}`, { headers: { Accept: "text/html" } })
  assert.equal(res.status, 200)
  return res.text()
}

test("el plan con gráficos muestra las tres tarjetas y el dato sin gráfico como texto", async () => {
  const plan = fixture("plan-con-graficos.json")
  const html = await abrir(plan)
  for (const cifra of ["76%", "13%", "44%"]) assert.ok(html.includes(cifra), cifra)
  const conGrafico = plan.industria.adopcion.filter((d) => d.grafico)
  assert.equal(conGrafico.length, 3)
  for (const { grafico } of conGrafico) assert.ok(html.includes(grafico.titulo), grafico.titulo)
  for (const d of plan.industria.adopcion) assert.ok(html.includes(d.texto), d.texto)
  assert.equal(html.match(/<figure/g)?.length, 3)
})

test("un plan sin gráficos se ve como antes, sin tarjetas", async () => {
  const html = await abrir(fixture("plan-valido.json"))
  assert.ok(!html.includes("<figure"))
})
