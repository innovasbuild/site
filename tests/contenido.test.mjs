import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"

const ROOT = new URL("..", import.meta.url).pathname
const modulos = ["central-ia", "contacto", "faq", "global", "blog", "home", "imagenes", "nosotros", "precios", "presentacion", "proyectos", "seo", "servicios"]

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

test("el home no nombra organismos ni ministerios", () => {
  for (const f of ["es.ts", "en.ts"]) {
    const texto = readFileSync(join(ROOT, "content/home", f), "utf8")
    for (const nombre of ["BID", "FAO", "SAGyP", "SENASA", "IDB"]) {
      assert.ok(!new RegExp(`"${nombre}"`).test(texto), `content/home/${f} nombra ${nombre}`)
    }
  }
})
