import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { industrias as es } from "../content/industrias/es.ts"
import { industrias as en } from "../content/industrias/en.ts"
import { ROTULO_CONSOLA as ROTULO } from "../content/industrias/types.ts"
import { INDUSTRIAS } from "../lib/i18n.ts"

const fixture = JSON.parse(readFileSync(new URL("./fixtures/industria-valida.json", import.meta.url), "utf8"))

const USD = { es: "USD 1.500", en: "USD 1,500" }
const OLAS = { es: /Ola [012]/g, en: /Wave [012]/g }
const PROHIBIDOS = [
  [/—/u, "guion largo (—)"],
  [/\p{Extended_Pictographic}/u, "emoji"],
  [/¿/u, "¿"],
  [/¡/u, "¡"],
  [/[≈~±]/u, "símbolo ≈ ~ ±"],
  [/Alidot|Estudio Spota|Lagomarsino|O'Keefe|Swiss Medical|Welttechnik|Prüne/u, "nombre de cliente"],
]

function* textos(valor, ruta = "") {
  if (typeof valor === "string") yield [ruta, valor]
  else if (Array.isArray(valor)) for (const [i, v] of valor.entries()) yield* textos(v, `${ruta}[${i}]`)
  else if (valor && typeof valor === "object") for (const [k, v] of Object.entries(valor)) yield* textos(v, ruta ? `${ruta}.${k}` : k)
}

function problemas(p, idioma) {
  const out = []
  const rango = (campo, n, min, max) => {
    if (n < min || n > max) out.push(`${campo}: ${n} elementos, debe haber de ${min} a ${max}`)
  }
  rango("dolores", p.dolores.items.length, 4, 6)
  rango("procesos.areas", p.procesos.areas.length, 2, 5)
  p.procesos.areas.forEach((a, i) => {
    if (a.tareas.length < 2) out.push(`procesos.areas[${i}].tareas: ${a.tareas.length}, debe haber al menos 2`)
  })
  rango("consola.skills", p.consola.skills.length, 3, 4)
  rango("decisiones", p.decisiones.items.length, 3, 5)
  if (p.implementacion.fases.length !== 4) out.push(`implementacion.fases: ${p.implementacion.fases.length}, deben ser exactamente 4`)
  rango("faq", p.faq.items.length, 6, 8)
  const largo = p.meta.descripcion.length
  if (largo < 120 || largo > 160) out.push(`meta.descripcion: ${largo} caracteres, debe tener de 120 a 160`)

  const { consola, ...resto } = p
  for (const [ruta, t] of textos(p)) {
    for (const [re, nombre] of PROHIBIDOS) if (re.test(t)) out.push(`${ruta}: contiene ${nombre}`)
  }
  for (const [ruta, t] of textos(resto)) {
    const sinPermitidos = t.replaceAll(USD[idioma], "").replace(OLAS[idioma], "")
    if (/\d/.test(sinPermitidos)) out.push(`${ruta}: cifra fuera de la consola`)
  }
  if (consola.rotulo !== ROTULO[idioma]) out.push(`consola.rotulo: debe ser "${ROTULO[idioma]}"`)
  for (const [ruta, t] of textos(p)) {
    if (idioma === "en" && /Central IA/.test(t)) out.push(`${ruta}: en inglés el producto es AI Central`)
    if (idioma === "es" && /AI Central/.test(t)) out.push(`${ruta}: en español el producto es Central IA`)
  }
  if (/^\s*(IA|AI)\b/.test(p.respuesta)) out.push("respuesta: no empieza con IA/AI")
  return out
}

test("la fixture válida no tiene problemas", () => assert.deepEqual(problemas(fixture, "es"), []))

test("detecta guion largo, ¿, cifras fuera de la consola y faq corta", () => {
  const mala = structuredClone(fixture)
  mala.dolores.items[0].texto = "Tarda — mucho"
  mala.h1 = "¿IA?"
  mala.respuesta = "Ahorra 30 horas."
  mala.faq.items = mala.faq.items.slice(0, 3)
  const p = problemas(mala, "es")
  for (const frag of ["—", "¿", "cifra", "faq"]) assert.ok(p.some((x) => x.includes(frag)), frag)
})

test("las olas de implementación y USD 1.500 no cuentan como cifras, 30 horas sí", () => {
  const ok = structuredClone(fixture)
  ok.implementacion.fases[2].texto = "En la Ola 1 se suman los primeros flujos."
  assert.deepEqual(problemas(ok, "es"), [])
  const mala = structuredClone(fixture)
  mala.implementacion.fases[2].texto = "Ahorra 30 horas."
  assert.ok(problemas(mala, "es").some((x) => x.includes("cifra")))
})

test("el rótulo de la consola y el nombre del producto dependen del idioma", () => {
  const p = problemas(fixture, "en")
  assert.ok(p.some((x) => x.includes("consola.rotulo")))
  const cia = structuredClone(fixture)
  cia.cierre.texto = "Prueba AI Central hoy."
  assert.ok(problemas(cia, "es").some((x) => x.includes("Central IA")))
})

test("es y en tienen las mismas claves, en el orden de INDUSTRIAS", () => {
  assert.deepEqual(es.lista.map((p) => p.clave), INDUSTRIAS.map((i) => i.es))
  assert.deepEqual(en.lista.map((p) => p.clave), INDUSTRIAS.map((i) => i.es))
})

test("cada industria publicada cumple el canon", () => {
  for (const p of es.lista) assert.deepEqual(problemas(p, "es"), [], p.clave)
  for (const p of en.lista) assert.deepEqual(problemas(p, "en"), [], p.clave)
})
