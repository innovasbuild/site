import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { industrias as es } from "../content/industrias/es.ts"
import { industrias as en } from "../content/industrias/en.ts"
import { ROTULO_CONSOLA as ROTULO } from "../content/industrias/types.ts"
import { INDUSTRIAS } from "../lib/i18n.ts"

const fixture = JSON.parse(readFileSync(new URL("./fixtures/industria-valida.json", import.meta.url), "utf8"))

const USD = { es: "USD 1.500", en: "USD 1,500" }
const OLAS = { es: /\bOla [012]\b/g, en: /\bWave [012]\b/g }
const PROHIBIDOS = [
  [/—/u, "guion largo (—)"],
  [/\p{Extended_Pictographic}/u, "emoji"],
  [/¡/u, "¡"],
  [/[≈~±]/u, "símbolo ≈ ~ ±"],
  [/Alidot|Estudio Spota|Lagomarsino|O['’]Keefe|Swiss Medical|Welttechnik|Prüne/iu, "nombre de cliente"],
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
  if (largo < 150 || largo > 160) out.push(`meta.descripcion: ${largo} caracteres, debe tener de 150 a 160`)

  const { consola, ...resto } = p
  // "¿" solo se permite como primer carácter de faq.items[].pregunta en español.
  const esPregunta = (ruta) => /^faq\.items\[\d+\]\.pregunta$/.test(ruta)
  for (const [ruta, t] of textos(p)) {
    for (const [re, nombre] of PROHIBIDOS) if (re.test(t)) out.push(`${ruta}: contiene ${nombre}`)
    const permitido = idioma === "es" && esPregunta(ruta) ? t.replace(/^¿/u, "") : t
    if (/¿/u.test(permitido)) out.push(`${ruta}: contiene ¿ fuera del inicio de una pregunta del faq`)
  }
  if (idioma === "es") {
    p.faq.items.forEach((it, i) => {
      if (!it.pregunta.startsWith("¿") || !it.pregunta.endsWith("?")) out.push(`faq.items[${i}].pregunta: en español debe empezar con ¿ y terminar con ?`)
    })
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

test("detecta guion largo, ¿ fuera de la pregunta, cifras fuera de la consola y faq corta", () => {
  const mala = structuredClone(fixture)
  mala.dolores.items[0].texto = "Tarda — mucho"
  mala.h1 = "¿IA?"
  mala.respuesta = "Ahorra 30 horas."
  mala.faq.items = mala.faq.items.slice(0, 3)
  const p = problemas(mala, "es")
  for (const frag of ["—", "¿", "cifra", "faq"]) assert.ok(p.some((x) => x.includes(frag)), frag)
})

test("¿ solo se permite al inicio de una pregunta del faq en español", () => {
  const con = (fn, idioma = "es") => {
    const m = structuredClone(fixture)
    fn(m)
    return problemas(m, idioma)
  }
  assert.deepEqual(con((m) => (m.faq.items[0].pregunta = "¿Con qué sistemas se conecta?")), [])
  assert.ok(con((m) => (m.faq.items[0].pregunta = "¿Qué hace ¿esto?")).some((x) => x.includes("¿")))
  assert.ok(con((m) => (m.faq.items[0].respuesta = "¿Sí?")).some((x) => x.includes("¿")))
  assert.ok(con((m) => (m.h1 = "¿IA?")).some((x) => x.includes("¿")))
  assert.ok(con((m) => (m.faq.items[0].pregunta = "Sin signos")).some((x) => x.includes("empezar con ¿")))
  assert.ok(con((m) => (m.faq.items[0].pregunta = "¿Sin cierre")).some((x) => x.includes("terminar con ?")))
  assert.ok(con((m) => (m.faq.items[0].pregunta = "¿Is it safe?"), "en").some((x) => x.includes("¿")))
})

test("las olas de implementación y USD 1.500 no cuentan como cifras, 30 horas sí", () => {
  const ok = structuredClone(fixture)
  ok.implementacion.fases[2].texto = "En la Ola 1 se suman los primeros flujos."
  assert.deepEqual(problemas(ok, "es"), [])
  const mala = structuredClone(fixture)
  mala.implementacion.fases[2].texto = "Ahorra 30 horas."
  assert.ok(problemas(mala, "es").some((x) => x.includes("cifra")))
})

test("el canon marca nombres de cliente en cualquier grafía, ¡, emoji, y también dentro de la consola", () => {
  const con = (fn) => {
    const m = structuredClone(fixture)
    fn(m)
    return problemas(m, "es")
  }
  assert.ok(con((m) => (m.cierre.texto = "Como en ALIDOT.")).some((x) => x.includes("cliente")))
  assert.ok(con((m) => (m.cierre.texto = "Como en lagomarsino.")).some((x) => x.includes("cliente")))
  assert.ok(con((m) => (m.cierre.texto = "Como en O’Keefe.")).some((x) => x.includes("cliente")))
  assert.ok(con((m) => (m.cierre.texto = "Como en O'Keefe.")).some((x) => x.includes("cliente")))
  assert.ok(con((m) => (m.h1 = "¡Hola!")).some((x) => x.includes("¡")))
  assert.ok(con((m) => (m.h1 = "Listo 🚀")).some((x) => x.includes("emoji")))
  assert.ok(con((m) => (m.consola.skills[0].nombre = "Skill Alidot")).some((x) => x.includes("cliente")))
  assert.ok(con((m) => (m.consola.titulo = "Hola ¡")).some((x) => x.includes("¡")))
  assert.ok(con((m) => (m.consola.titulo = "Hola 🚀")).some((x) => x.includes("emoji")))
})

test("Ola y Wave solo cuentan como fase con límite de palabra", () => {
  const m = structuredClone(fixture)
  m.implementacion.fases[2].texto = "Cola 1 del banco."
  assert.ok(problemas(m, "es").some((x) => x.includes("cifra")))
  const e = structuredClone(fixture)
  e.implementacion.texto = "A USD 1,500 wave."
  e.implementacion.fases.forEach((f, i) => (f.titulo = `Wave ${i % 3}`))
  const cifras = (x) => problemas(x, "en").filter((m) => m.includes("cifra"))
  assert.deepEqual(cifras(e), [])
  e.implementacion.fases[2].texto = "Gwave 1 hits."
  assert.equal(cifras(e).length, 1)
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

test("es y en tienen el mismo blog por clave", () => {
  for (const p of es.lista) assert.equal(en.lista.find((q) => q.clave === p.clave)?.blog, p.blog, p.clave)
})

test("cada industria publicada cumple el canon", () => {
  for (const p of es.lista) assert.deepEqual(problemas(p, "es"), [], p.clave)
  for (const p of en.lista) assert.deepEqual(problemas(p, "en"), [], p.clave)
})

test("los botones y el cierre prometen el diagnóstico y el plan, no el informe viejo", () => {
  for (const [{ ui, lista }, viejo, diagnostico, plan] of [
    [es, /informe/i, /diagnóstico/, /plan/],
    [en, /report/i, /assessment/, /plan/],
  ]) {
    assert.match(ui.ctaDiagnostico, diagnostico)
    for (const { cierre } of lista) {
      const texto = `${cierre.titulo} ${cierre.texto}`
      assert.match(texto, diagnostico)
      assert.match(texto, plan)
      assert.doesNotMatch(texto, viejo)
    }
  }
})
