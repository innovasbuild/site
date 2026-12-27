import { test, beforeEach, afterEach } from "node:test"
import assert from "node:assert/strict"
import { createHash } from "node:crypto"
import { readFileSync } from "node:fs"
import { fetchPaginaCuentaRemota, paginaCuentaSchema, CONTRACT_VERSION } from "../lib/paginas-cuenta-remotas.ts"

const fixture = JSON.parse(readFileSync(new URL("./fixtures/pagina-cuenta-prune.json", import.meta.url), "utf8"))
const planFixture = JSON.parse(readFileSync(new URL("./fixtures/plan-valido.json", import.meta.url), "utf8"))
const clone = () => structuredClone(fixture)
const SECRET = "secreto-de-lectura"

const ENV = {
  ACCOUNT_PAGES_API_URL: "https://plataforma.test/",
  ACCOUNT_PAGES_TENANT: "innovas",
  ACCOUNT_PAGES_READ_SECRET: SECRET,
}
const guardado = {}
beforeEach(() => {
  for (const k of Object.keys(ENV)) {
    guardado[k] = process.env[k]
    process.env[k] = ENV[k]
  }
})
afterEach(() => {
  for (const k of Object.keys(ENV)) {
    if (guardado[k] === undefined) delete process.env[k]
    else process.env[k] = guardado[k]
  }
})

const respuesta = (status, body) =>
  new Response(typeof body === "string" ? body : JSON.stringify(body), { status })
const falso = (res) => {
  const llamadas = []
  const fetchImpl = async (url, init) => {
    llamadas.push({ url, init })
    if (res instanceof Error) throw res
    return res
  }
  return { fetchImpl, llamadas }
}
const ok = (content = fixture, extra = {}) => respuesta(200, { contractVersion: 1, language: content.idioma, content, ...extra })
const sinLog = (t) => t.mock.method(console, "error", () => {})

// --- esquema ---
test("el fixture de Prüne valida", () => {
  assert.equal(paginaCuentaSchema.safeParse(fixture).success, true)
  assert.equal(CONTRACT_VERSION, 1)
})

const rechaza = (nombre, mutar) =>
  test(`esquema rechaza: ${nombre}`, () => {
    const p = clone()
    mutar(p)
    assert.equal(paginaCuentaSchema.safeParse(p).success, false)
  })
const acepta = (href) =>
  test(`esquema acepta href ${JSON.stringify(href)}`, () => {
    const p = clone()
    p.cierre.cta.href = href
    assert.equal(paginaCuentaSchema.safeParse(p).success, true)
  })

for (const h of ["https://innov.as/x", "mailto:a@b.co", "/contacto"]) acepta(h)
for (const h of ["javascript:alert(1)", "//evil.example", "/\\evil.example", "/\t/evil.example", "/\n/evil.example", "https://ok.example/\tx", "mailto:a@b.co\n", "https://ok.example/ x", "http://x.test"])
  rechaza(`href ${JSON.stringify(h)}`, (p) => { p.cierre.cta.href = h })
rechaza("sin consola", (p) => { delete p.consola })
rechaza("consola.skills vacío", (p) => { p.consola.skills = [] })
rechaza("idea.lobulos vacío", (p) => { p.idea.lobulos = [] })
rechaza("etapas.fases vacío", (p) => { p.etapas.fases = [] })
rechaza("repetitivo.filas vacío", (p) => { p.repetitivo.filas = [] })
rechaza("fase -1", (p) => { p.idea.lobulos[0].nodos.push({ nombre: "x", fase: -1 }) })
rechaza("fase 1.5", (p) => { p.idea.lobulos[0].nodos.push({ nombre: "x", fase: 1.5 }) })
rechaza("color que no es #RRGGBB", (p) => { p.idea.lobulos[0].color = "teal" })
for (const s of ["Prune", "prune_x", "-prune", "a--b", "a".repeat(81)]) rechaza(`slug ${s.slice(0, 12)}`, (p) => { p.slug = s })
rechaza("idioma pt", (p) => { p.idioma = "pt" })
rechaza("parte de resultado desconocida", (p) => { p.consola.skills[0].resultado.push({ video: "x" }) })
rechaza("campos desconocidos", (p) => { p.cierre.extra = "x" })
test("esquema rechaza null y strings", () => {
  assert.equal(paginaCuentaSchema.safeParse(null).success, false)
  assert.equal(paginaCuentaSchema.safeParse("x").success, false)
})

// --- lectura remota ---
test("200 válido devuelve la página, con URL, bearer y revalidate", async () => {
  const { fetchImpl, llamadas } = falso(ok())
  const p = await fetchPaginaCuentaRemota("prune", { fetchImpl })
  assert.deepEqual(p, { tipo: "presentacion", p: fixture })
  assert.equal(llamadas.length, 1)
  assert.equal(llamadas[0].url, "https://plataforma.test/api/public/account-pages/innovas/prune")
  assert.equal(llamadas[0].init.headers.Authorization, `Bearer ${SECRET}`)
  assert.deepEqual(llamadas[0].init.next, { revalidate: 60 })
  assert.equal(llamadas[0].init.cache, undefined)
})

test("404 devuelve null", async () => {
  const { fetchImpl } = falso(respuesta(404, { error: "not_found" }))
  assert.equal(await fetchPaginaCuentaRemota("prune", { fetchImpl }), null)
})

test("otro estado devuelve null y loguea sin el secreto", async (t) => {
  const log = sinLog(t)
  const { fetchImpl } = falso(respuesta(500, { error: "internal" }))
  assert.equal(await fetchPaginaCuentaRemota("prune", { fetchImpl }), null)
  assert.equal(log.mock.callCount(), 1)
})

test("contenido inválido devuelve null y loguea", async (t) => {
  const log = sinLog(t)
  const malo = clone()
  delete malo.consola
  const { fetchImpl } = falso(ok(malo, { language: "es" }))
  assert.equal(await fetchPaginaCuentaRemota("prune", { fetchImpl }), null)
  assert.equal(log.mock.callCount(), 1)
})

test("contractVersion 1 devuelve { tipo: 'presentacion' }", async () => {
  const { fetchImpl } = falso(ok())
  assert.equal((await fetchPaginaCuentaRemota("prune", { fetchImpl })).tipo, "presentacion")
})

test("contractVersion 2 con un plan devuelve { tipo: 'plan' }", async () => {
  const { fetchImpl } = falso(ok(planFixture, { contractVersion: 2 }))
  assert.deepEqual(await fetchPaginaCuentaRemota(planFixture.slug, { fetchImpl }), { tipo: "plan", p: planFixture })
})

for (const [nombre, contenido, extra] of [
  ["contractVersion 3", planFixture, { contractVersion: 3 }],
  ["contractVersion 2 como texto", planFixture, { contractVersion: "2" }],
  ["contractVersion 2 con contenido de presentación", fixture, { contractVersion: 2 }],
  ["contractVersion 1 con contenido de plan", planFixture, { contractVersion: 1 }],
  ["contractVersion 2 con language distinto de idioma", planFixture, { contractVersion: 2, language: "en" }],
]) {
  test(`${nombre} devuelve null y loguea`, async (t) => {
    const log = sinLog(t)
    const { fetchImpl } = falso(ok(contenido, extra))
    assert.equal(await fetchPaginaCuentaRemota("prune", { fetchImpl }), null)
    assert.equal(log.mock.callCount(), 1)
  })
}

test("un plan inválido se loguea sin su contenido", async (t) => {
  const log = sinLog(t)
  const malo = structuredClone(planFixture)
  malo.empresa.datos = 9
  malo.cierre.freno = "texto-privado"
  const { fetchImpl } = falso(ok(malo, { contractVersion: 2 }))
  assert.equal(await fetchPaginaCuentaRemota(planFixture.slug, { fetchImpl }), null)
  assert.doesNotMatch(JSON.stringify(log.mock.calls), /texto-privado/)
})

// El slug lleva el nombre de la empresa y, en un plan, el código que protege la página.
const huella = (slug) => createHash("sha256").update(slug).digest("hex").slice(0, 8)
for (const [tipo, version, base] of [["presentación", 1, fixture], ["plan", 2, planFixture]]) {
  const { slug, cuenta } = base
  const caminos = {
    "estado 500": () => respuesta(500, { error: slug }),
    "versión no soportada": () => ok(base, { contractVersion: 3 }),
    "contenido inválido": () => ok({ ...base, idioma: cuenta, [cuenta]: slug }, { contractVersion: version }),
    "language cruzado": () => ok(base, { contractVersion: version, language: base.idioma === "es" ? "en" : "es" }),
    "cuerpo que no es JSON": () => respuesta(200, `<html>${slug} ${cuenta}`),
    "fetch que tira": () => new Error(`falló https://plataforma.test/${slug} ${cuenta}`),
  }
  for (const [camino, res] of Object.entries(caminos)) {
    test(`log de ${tipo}, ${camino}: huella sí, slug y empresa no`, async (t) => {
      const log = sinLog(t)
      const { fetchImpl } = falso(res())
      assert.equal(await fetchPaginaCuentaRemota(slug, { fetchImpl }), null)
      assert.equal(log.mock.callCount(), 1)
      const texto = log.mock.calls[0].arguments.map(String).join(" ")
      assert.ok(texto.includes(huella(slug)), "falta la huella")
      assert.ok(!texto.toLowerCase().includes(slug.toLowerCase()), "aparece el slug")
      assert.ok(!texto.toLowerCase().includes(cuenta.toLowerCase()), "aparece la empresa")
    })
  }
}

test("language distinto de content.idioma devuelve null y loguea", async (t) => {
  const log = sinLog(t)
  const { fetchImpl } = falso(ok(fixture, { language: fixture.idioma === "es" ? "en" : "es" }))
  assert.equal(await fetchPaginaCuentaRemota("prune", { fetchImpl }), null)
  assert.equal(log.mock.callCount(), 1)
})

test("cuerpo que no es JSON devuelve null y loguea", async (t) => {
  const log = sinLog(t)
  const { fetchImpl } = falso(respuesta(200, "<html>"))
  assert.equal(await fetchPaginaCuentaRemota("prune", { fetchImpl }), null)
  assert.equal(log.mock.callCount(), 1)
})

test("fetch que tira devuelve null y no filtra el secreto", async (t) => {
  const log = sinLog(t)
  const { fetchImpl } = falso(new Error("red caída"))
  assert.equal(await fetchPaginaCuentaRemota("prune", { fetchImpl }), null)
  assert.equal(log.mock.callCount(), 1)
  assert.doesNotMatch(JSON.stringify(log.mock.calls), new RegExp(SECRET))
})

for (const faltante of Object.keys(ENV)) {
  test(`sin ${faltante} devuelve null sin llamar a fetch`, async () => {
    delete process.env[faltante]
    const { fetchImpl, llamadas } = falso(ok())
    assert.equal(await fetchPaginaCuentaRemota("prune", { fetchImpl }), null)
    assert.equal(llamadas.length, 0)
  })
}

test("slug con forma inválida devuelve null sin llamar a fetch", async () => {
  const { fetchImpl, llamadas } = falso(ok())
  for (const s of ["../x", "Prune", "a/b", "a".repeat(81), ""]) {
    assert.equal(await fetchPaginaCuentaRemota(s, { fetchImpl }), null)
  }
  assert.equal(llamadas.length, 0)
})

test("la URL nunca lleva query y siempre revalida a los 60 s, aunque llegue una vista", async () => {
  const { fetchImpl, llamadas } = falso(ok())
  await fetchPaginaCuentaRemota("prune", { vista: "TOKEN123", fetchImpl })
  assert.equal(llamadas[0].url, "https://plataforma.test/api/public/account-pages/innovas/prune")
  assert.equal(llamadas[0].init.next.revalidate, 60)
  assert.equal(llamadas[0].init.cache, undefined)
})

test("ACCOUNT_PAGES_API_URL sin esquema devuelve null, sin fetch y sin loguear su valor", async (t) => {
  const log = sinLog(t)
  process.env.ACCOUNT_PAGES_API_URL = "plataforma.test"
  const { fetchImpl, llamadas } = falso(ok())
  assert.equal(await fetchPaginaCuentaRemota("prune", { fetchImpl }), null)
  assert.equal(llamadas.length, 0)
  assert.equal(log.mock.callCount(), 1)
  const texto = JSON.stringify(log.mock.calls)
  assert.match(texto, /ACCOUNT_PAGES_API_URL/)
  assert.doesNotMatch(texto, /plataforma\.test/)
})
