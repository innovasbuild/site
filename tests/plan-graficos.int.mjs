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

// Los tres dibujos, cada uno dentro de su tarjeta. Las marcas data-* separan la grilla de la leyenda y del texto.
const tarjetas = (html) => html.match(/<figure.*?<\/figure>/gs) ?? []
const veces = (html, patron) => html.match(new RegExp(patron, "g"))?.length ?? 0
const puntos = (html) => [veces(html, 'data-punto="lleno"'), veces(html, 'data-punto="anillo"'), veces(html, 'data-punto="vacio"')]
const marcas = (html) => [...html.matchAll(/data-marca="(\w+)".*?(\d+)%/g)].map((m) => `${m[2]} ${m[1]}`)

test("los dibujos: barras a su ancho, puntos, figuras y todo oculto al lector de pantalla", async () => {
  const [barras, cambio, figuras] = tarjetas(await abrir(fixture("plan-con-graficos.json")))
  for (const t of [barras, cambio, figuras]) assert.match(t, /<div[^>]*aria-hidden="true"[^>]*data-dibujo=/)
  for (const ancho of [76, 47, 36, 26]) assert.ok(barras.includes(`style="width:${ancho}%"`), `barra ${ancho}`)
  assert.deepEqual(puntos(cambio), [13, 31, 56])
  assert.deepEqual(marcas(cambio), ["44 anillo", "13 lleno"])
  assert.deepEqual([veces(figuras, 'data-llena="true"'), veces(figuras, 'data-llena="false"')], [6, 4])
  assert.equal(veces(barras + cambio + figuras, "<h4"), 3)
})

test("bordes: barra en 0 y en 100, y un valor que baja", async () => {
  const [barras, cambio] = tarjetas(await abrir({ slug: "bordes-ejemplo" }))
  for (const ancho of [100, 0]) assert.ok(barras.includes(`style="width:${ancho}%"`), `barra ${ancho}`)
  assert.equal(veces(barras, "data-pista"), 4)
  assert.deepEqual(puntos(cambio), [13, 31, 56])
  assert.deepEqual(marcas(cambio), ["13 lleno", "44 anillo"])
})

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

test("los dibujos de rubro: piezas y relleno según el valor, con el número escrito", async () => {
  const [carga, pallets, camiones, casco] = tarjetas(await abrir({ slug: "dibujos-ejemplo" }))
  for (const t of [carga, pallets, camiones, casco]) assert.match(t, /<div[^>]*aria-hidden="true"[^>]*data-dibujo=/)
  // Cada trama sale en los dos tamaños del dibujo y una vez más en la leyenda.
  assert.deepEqual([0, 1, 2, 3].map((k) => veces(carga, `data-pieza="${k}"`)), [57, 29, 10, 4].map((n) => n * 2 + 1))
  assert.equal(veces(pallets, 'data-pieza="llena"'), 25 + 13)
  assert.equal(veces(pallets, 'data-pieza="vacia"'), 75 + 87)
  for (const v of ["16.6", "17.5"]) assert.ok(camiones.includes(`data-lleno="${v}"`), v)
  for (const n of ["56,6%", "29,4%", "9,8%", "4,2%"]) assert.ok(carga.includes(n), n)
  assert.equal(veces(casco, 'data-llena="true"'), 2)
})
