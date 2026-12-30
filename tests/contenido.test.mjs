import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"

const ROOT = new URL("..", import.meta.url).pathname
const modulos = ["central-ia", "contacto", "faq", "global", "blog", "home", "imagenes", "industrias", "informe", "nosotros", "plan", "precios", "presentacion", "proyectos", "quiz", "seo", "servicios"]

const hrefsInternos = (archivo) =>
  [...readFileSync(archivo, "utf8").matchAll(/href:\s*"(\/[^"]*)"/g)].map((m) => m[1])

for (const modulo of modulos) {
  test(`content/${modulo} tiene es.ts, en.ts e index.ts`, () => {
    for (const f of ["es.ts", "en.ts", "index.ts"]) {
      assert.ok(existsSync(join(ROOT, "content", modulo, f)), `falta content/${modulo}/${f}`)
    }
  })

  test(`content/${modulo}/es.ts no tiene href internos bajo /en`, () => {
    const malos = hrefsInternos(join(ROOT, "content", modulo, "es.ts")).filter((h) => h === "/en" || h.startsWith("/en/"))
    assert.deepEqual(malos, [])
  })

  test(`content/${modulo}/en.ts: los href internos empiezan con /en (o son /cuentas)`, () => {
    const malos = hrefsInternos(join(ROOT, "content", modulo, "en.ts")).filter(
      (h) => !(h === "/en" || h.startsWith("/en/") || h.startsWith("/cuentas")),
    )
    assert.deepEqual(malos, [])
  })

  test(`content/${modulo}/en.ts está escrito, no reexporta es`, () => {
    const texto = readFileSync(join(ROOT, "content", modulo, "en.ts"), "utf8")
    assert.ok(!/export \* from "\.\/es"/.test(texto), "reexporta ./es")
  })

  test(`content/${modulo}/en.ts llama AI Central al producto`, () => {
    const texto = readFileSync(join(ROOT, "content", modulo, "en.ts"), "utf8")
    assert.ok(!/Central IA|Central AI/i.test(texto), "dice Central IA o Central AI")
  })
}

test("content/legal tiene es.ts, en.ts e index.ts, y el inglés no reexporta es", () => {
  for (const f of ["es.ts", "en.ts", "index.ts"]) assert.ok(existsSync(join(ROOT, "content/legal", f)), `falta content/legal/${f}`)
  const en = readFileSync(join(ROOT, "content/legal/en.ts"), "utf8")
  assert.ok(!/export \* from "\.\/es"/.test(en))
  assert.ok(!/Central IA|Central AI/i.test(en))
  assert.ok(!/prevalec|prevail|Spanish version (shall|will)/i.test(en), "el inglés no puede decir que el español prevalece")
})

test("content/cuentas: las cuentas en inglés coinciden con CUENTAS_EN de lib/i18n.ts", async () => {
  const { readdirSync } = await import("node:fs")
  const { CUENTAS_EN } = await import("../lib/i18n.ts")
  const dir = join(ROOT, "content/cuentas")
  const enIngles = readdirSync(dir)
    .filter((f) => f.endsWith(".ts") && !["index.ts", "types.ts"].includes(f))
    .map((f) => readFileSync(join(dir, f), "utf8"))
    .filter((t) => /idioma:\s*"en"/.test(t))
    .map((t) => t.match(/slug:\s*"([^"]+)"/)[1])
  assert.deepEqual([...enIngles].sort(), [...CUENTAS_EN].sort())
})

test("home, servicios y faq no nombran organismos ni ministerios", () => {
  const prohibido = /\b(BID|IDB|FAO|SAGyP|SENASA)\b|Ministeri|Ministry/
  for (const dir of ["home", "servicios", "faq"]) {
    for (const f of ["es.ts", "en.ts"]) {
      const texto = readFileSync(join(ROOT, "content", dir, f), "utf8")
      assert.ok(!prohibido.test(texto), `content/${dir}/${f} nombra un organismo o ministerio`)
    }
  }
})

test("privacidad: dice qué queda en el CRM y qué puede salir publicado, en los dos idiomas", async () => {
  const casos = {
    es: {
      sinConfirmar: [/4 horas y no confirmaste, guardamos tus datos .* CRM/, /72 horas .* la copia del CRM queda/],
      nota: /puede incluir lo que escribiste en la nota/,
      error: /termina con error.*CRM se conserva/,
      falso: /se borran enteros|el link deja de funcionar|hasta que pidas borrarlos|contenido que se haya llegado a generar/,
      terceros: /modelos de IA y de búsqueda/,
      formulario: /solo para/i,
    },
    en: {
      sinConfirmar: [/4 hours go by and you haven't confirmed, we save your details .* CRM/, /72 hours .* the CRM copy stays/],
      nota: /may include what you wrote in the note/,
      error: /ends in an error.*CRM.*is kept/,
      falso: /deleted in full|the link stops working|until you ask us to delete it|any content already generated/,
      terceros: /AI model and web search providers/,
      formulario: /only use/i,
    },
  }
  for (const [idioma, c] of Object.entries(casos)) {
    const { privacidad } = await import(`../content/legal/${idioma}.ts`)
    const items = (n) => privacidad.sections.find((s) => s.title.startsWith(`${n}.`)).blocks.flatMap((b) => b.ul ?? [])
    const alguno = (n, re) => assert.ok(items(n).some((i) => re.test(i)), `${idioma}: falta ${re}`)
    for (const re of [...c.sinConfirmar, c.nota, c.error]) alguno(13, re)
    alguno(5, c.terceros)
    assert.doesNotMatch(items(13).join("\n"), c.falso, idioma)
    // La línea del formulario no promete menos usos que la política.
    const { contacto } = await import(`../content/quiz/${idioma}.ts`)
    assert.doesNotMatch(contacto.privacidad.texto, c.formulario, idioma)
  }
})

test("privacidad: la sección del diagnóstico y del plan dice los plazos y la medición, en los dos idiomas", async () => {
  const casos = [
    ["es", /90 días:\*\*.*borramos su contenido/, /72 horas/, /hasta cuatro más/, /dos páginas más/],
    ["en", /90 days:\*\*.*delete its content/, /72 hours/, /up to four more/, /two more pages/],
  ]
  for (const [idioma, dias, horas, paginas, viejo] of casos) {
    const { privacidad } = await import(`../content/legal/${idioma}.ts`)
    const seccion = privacidad.sections.find((s) => s.title.startsWith("13."))
    const items = seccion.blocks.flatMap((b) => ("ul" in b ? b.ul : [b.p]))
    const texto = items.join("\n")
    for (const re of [dias, horas, paginas, /24 (meses desde la última interacción|months after the last interaction)/, /Google Analytics/, /HubSpot/]) assert.match(texto, re, idioma)
    assert.doesNotMatch(texto, viejo, idioma)
    assert.doesNotMatch(texto, /—/, idioma)
    // Un par de guiones bajos fuera de la negrita sale como cursiva y se come los guiones (components/legal-document.tsx).
    for (const item of items) assert.doesNotMatch(item.replace(/\*\*[^*]+\*\*/g, ""), /_[^_]+_/, idioma)
  }
})

test("privacidad: dice que el avance del diagnóstico queda en la pestaña y cuándo se borra", async () => {
  for (const [idioma, re] of [
    ["es", /avance se guarda solo en tu navegador, en esa pestaña, y se borra/],
    ["en", /progress is stored only in your browser, in that tab, and is deleted/],
  ]) {
    const { privacidad } = await import(`../content/legal/${idioma}.ts`)
    const items = privacidad.sections.find((s) => s.title.startsWith("13.")).blocks.flatMap((b) => b.ul ?? [])
    assert.match(items.find((i) => /^\*\*(Cookies técnicas|Technical cookies)/.test(i)), re, idioma)
  }
})

test("privacidad: la medición nombra el diagnóstico, el plan y el informe, y el avance no promete borrarse al cerrar la pestaña", async () => {
  for (const [idioma, medicion, viejo, avance, registra] of [
    ["es", /\*\* en el diagnóstico y el plan usamos solo Google Analytics\. En el informe /, /formulario/, /pestaña.*salvo que el navegador la restaure/, /Google Analytics registra qué preguntas viste y el canal por el que llegaste, sin tus respuestas/],
    ["en", /\*\* on the assessment and the plan, we use only Google Analytics\. On the report /, /\bform\b/, /tab.*unless your browser restores it/, /Google Analytics records which questions you saw and the channel that brought you here, without your answers/],
  ]) {
    const { privacidad } = await import(`../content/legal/${idioma}.ts`)
    const items = privacidad.sections.find((s) => s.title.startsWith("13.")).blocks.flatMap((b) => b.ul ?? [])
    const texto = items.join("\n")
    assert.match(texto, medicion, idioma)
    assert.doesNotMatch(texto, viejo, idioma)
    assert.match(texto, avance, idioma)
    assert.match(texto, registra, idioma)
  }
})
