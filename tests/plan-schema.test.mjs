import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { oportunidadesSinRepetir, planSchema, PLAN_CONTRACT_VERSION } from "../lib/plan-schema.ts"

const fixture = JSON.parse(readFileSync(new URL("./fixtures/plan-valido.json", import.meta.url), "utf8"))
const valida = (mutar) => {
  const p = structuredClone(fixture)
  mutar(p)
  return planSchema.safeParse(p).success
}
const acepta = (nombre, mutar) => test(`acepta: ${nombre}`, () => assert.equal(valida(mutar), true))
const rechaza = (nombre, mutar) => test(`rechaza: ${nombre}`, () => assert.equal(valida(mutar), false))

test("el fixture compartido con la plataforma valida, sin cambios", () => {
  assert.equal(PLAN_CONTRACT_VERSION, 2)
  assert.deepEqual(planSchema.parse(fixture), fixture)
})

acepta("queHace y nombre null", (p) => { p.portada.queHace = null; p.industria.nombre = null })
acepta("evidencia confirmada", (p) => { p.industria.evidencia = "confirmada" })
acepta("texto de 600", (p) => { p.cuenta = "a".repeat(600) })
// La plataforma (zod 4) cuenta caracteres Unicode; un emoji ocupa dos unidades UTF-16.
acepta("texto de 600 emojis", (p) => { p.cuenta = "😀".repeat(600) })
acepta("url de 600 con emojis", (p) => { p.cierre.reunion = "https://ok.example/" + "😀".repeat(581) })
acepta("id de 60", (p) => { p.oportunidades[0].id = "a".repeat(60) })
for (const nivel of ["por_empezar", "uso_suelto", "en_orden", "listos_para_escalar"]) acepta(`nivel ${nivel}`, (p) => { p.portada.nivel = nivel })
for (const freno of ["por_donde_empezar", "seguridad", "tiempo", "costo", "ya_probamos", "dudas_equipo"]) acepta(`freno ${freno}`, (p) => { p.cierre.freno = freno })

rechaza("2 oportunidades", (p) => { p.oportunidades.pop() })
rechaza("4 oportunidades", (p) => { p.oportunidades.push(p.oportunidades[0]) })
rechaza("un campo de más", (p) => { p.extra = "x" })
rechaza("un campo de más anidado", (p) => { p.industria.adopcion[0].extra = "x" })
rechaza("tipo presentacion", (p) => { p.tipo = "presentacion" })
rechaza("idioma pt", (p) => { p.idioma = "pt" })
rechaza("slug con mayúsculas", (p) => { p.slug = "Estudio" })
rechaza("slug de 81", (p) => { p.slug = "a".repeat(81) })
rechaza("texto vacío", (p) => { p.primera.hoy = "" })
rechaza("texto de 601", (p) => { p.primera.hoy = "a".repeat(601) })
rechaza("texto de 601 emojis", (p) => { p.primera.hoy = "😀".repeat(601) })
rechaza("url de 601 con emojis", (p) => { p.cierre.reunion = "https://ok.example/" + "😀".repeat(582) })
rechaza("id de 61", (p) => { p.oportunidades[0].id = "a".repeat(61) })
rechaza("nivel desconocido", (p) => { p.portada.nivel = "bajo" })
rechaza("13 puntos", (p) => { p.portada.puntos = 13 })
rechaza("respuesta 4", (p) => { p.empresa.datos = 4 })
rechaza("respuesta 1.5", (p) => { p.empresa.datos = 1.5 })
rechaza("un solo dato de adopción", (p) => { p.industria.adopcion.pop() })
rechaza("4 frenos", (p) => { p.industria.frenos = ["a", "b", "c", "d"] })
rechaza("año con decimales", (p) => { p.industria.adopcion[0].anio = 2026.5 })
rechaza("id con guion bajo", (p) => { p.oportunidades[0].id = "a_b" })
rechaza("2 pasos", (p) => { p.primera.pasos = ["a", "b"] })
rechaza("7 pasos", (p) => { p.primera.pasos = Array(7).fill("a") })
rechaza("sin datos", (p) => { p.primera.datos = [] })
rechaza("2 meses", (p) => { p.meses.pop() })
rechaza("4 acciones", (p) => { p.semana.push("x") })
rechaza("freno desconocido", (p) => { p.cierre.freno = "otro" })
for (const url of ["javascript:alert(1)", "http://example.com", "mailto:a@b.co", "/contacto", "https://", "https://ok.example/ x", "https://ok.example/\\x", "https://ok.example/\u00a0x"]) {
  rechaza(`reunion ${JSON.stringify(url)}`, (p) => { p.cierre.reunion = url })
  rechaza(`fuente ${JSON.stringify(url)}`, (p) => { p.industria.adopcion[0].url = url })
}

test("sin IA, el plan no repite textos: cambia igual a beneficio y porque igual a hoy no se muestran", () => {
  const p = structuredClone(fixture)
  p.oportunidades[0].porque = p.primera.hoy
  for (const o of p.oportunidades) o.cambia = o.beneficio
  const o = oportunidadesSinRepetir(p)
  assert.deepEqual(o.map((x) => x.porque), [null, p.oportunidades[1].porque, p.oportunidades[2].porque])
  assert.deepEqual(o.map((x) => x.cambia), [null, null, null])
})

test("con textos distintos, las oportunidades quedan completas", () => {
  assert.deepEqual(oportunidadesSinRepetir(fixture), fixture.oportunidades)
})

const conGraficos = JSON.parse(readFileSync(new URL("./fixtures/plan-con-graficos.json", import.meta.url), "utf8"))
const validaGrafico = (mutar) => {
  const p = structuredClone(conGraficos)
  const [barras, cambio, proporcion] = p.industria.adopcion.map((d) => d.grafico)
  mutar({ barras, cambio, proporcion })
  return planSchema.safeParse(p).success
}
const aceptaGrafico = (nombre, mutar) => test(`acepta gráfico: ${nombre}`, () => assert.equal(validaGrafico(mutar), true))
const rechazaGrafico = (nombre, mutar) => test(`rechaza gráfico: ${nombre}`, () => assert.equal(validaGrafico(mutar), false))

test("el plan con gráficos valida, sin cambios", () => {
  assert.deepEqual(planSchema.parse(conGraficos), conGraficos)
})

for (const valor of [0, 100, 55.9, 0.7]) aceptaGrafico(`valor ${valor}`, (g) => { g.barras.items[0].valor = valor })
aceptaGrafico("dos ítems", (g) => { g.barras.items.length = 2 })
aceptaGrafico("cinco ítems", (g) => { g.barras.items.push(g.barras.items[0]) })
aceptaGrafico("título de 120 emojis", (g) => { g.barras.titulo = "😀".repeat(120) })
aceptaGrafico("etiqueta de 60 emojis", (g) => { g.barras.items[0].etiqueta = "😀".repeat(60) })
aceptaGrafico("1 de 3", (g) => { g.proporcion.cuenta = 1; g.proporcion.de = 3 })
aceptaGrafico("10 de 10", (g) => { g.proporcion.cuenta = 10 })
for (const figura of ["persona", "edificio", "escudo", "fabrica", "hospital", "camion", "casco"]) aceptaGrafico(`figura ${figura}`, (g) => { g.proporcion.figura = figura })

for (const valor of [101, -1, 55.95]) {
  rechazaGrafico(`valor ${valor}`, (g) => { g.barras.items[0].valor = valor })
  rechazaGrafico(`valor anterior ${valor}`, (g) => { g.cambio.antes.valor = valor })
}
rechazaGrafico("un solo ítem", (g) => { g.barras.items.length = 1 })
rechazaGrafico("seis ítems", (g) => { g.barras.items.push(g.barras.items[0], g.barras.items[0]) })
rechazaGrafico("cuenta 11 de 10", (g) => { g.proporcion.cuenta = 11 })
rechazaGrafico("cuenta 0", (g) => { g.proporcion.cuenta = 0 })
rechazaGrafico("cuenta 1.5", (g) => { g.proporcion.cuenta = 1.5 })
rechazaGrafico("de 2", (g) => { g.proporcion.cuenta = 1; g.proporcion.de = 2 })
rechazaGrafico("de 11", (g) => { g.proporcion.de = 11 })
rechazaGrafico("figura robot", (g) => { g.proporcion.figura = "robot" })
rechazaGrafico("tipo torta", (g) => { g.barras.tipo = "torta" })
rechazaGrafico("un campo de más", (g) => { g.barras.extra = "x" })
rechazaGrafico("un campo de más en un ítem", (g) => { g.barras.items[0].extra = "x" })
rechazaGrafico("un campo de más en antes", (g) => { g.cambio.antes.extra = "x" })
rechazaGrafico("antes y ahora del mismo año", (g) => { g.cambio.antes.anio = g.cambio.ahora.anio })
rechazaGrafico("antes posterior a ahora", (g) => { g.cambio.antes.anio = 2027 })
rechazaGrafico("año con decimales", (g) => { g.cambio.antes.anio = 2025.5 })
rechazaGrafico("título vacío", (g) => { g.barras.titulo = "" })
rechazaGrafico("título de 121", (g) => { g.barras.titulo = "a".repeat(121) })
rechazaGrafico("etiqueta de 61", (g) => { g.barras.items[0].etiqueta = "a".repeat(61) })
