import { test, beforeEach, afterEach } from "node:test"
import assert from "node:assert/strict"
import { solicitarInforme, confirmarInforme, estadoInforme } from "../lib/informe-remoto.ts"

const SECRET = "secreto-de-escritura"
const TOKEN = "A".repeat(43)
const PUBLIC_ID = "B".repeat(22)
const ENV = {
  ACCOUNT_PAGES_API_URL: "https://plataforma.test/",
  ACCOUNT_PAGES_TENANT: "innovas",
  OPPORTUNITY_REPORTS_WRITE_SECRET: SECRET,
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
    return typeof res === "function" ? res() : res
  }
  return { fetchImpl, llamadas }
}
const pedido = {
  locale: "es", name: "Ana", email: "ana@empresa.com", company: "Empresa",
  website: "https://empresa.com", vertical: "agro", size: "11-50",
}

test("solicitar: 202 da ok, POST con bearer, JSON y no-store", async () => {
  const { fetchImpl, llamadas } = falso(respuesta(202, { ok: true }))
  assert.deepEqual(await solicitarInforme(pedido, { fetchImpl }), { ok: true })
  const { url, init } = llamadas[0]
  assert.equal(url, "https://plataforma.test/api/public/opportunity-reports/innovas")
  assert.equal(init.method, "POST")
  assert.equal(init.headers.Authorization, `Bearer ${SECRET}`)
  assert.equal(init.headers["Content-Type"], "application/json")
  assert.equal(init.cache, "no-store")
  assert.deepEqual(JSON.parse(init.body), pedido)
})

for (const error of ["free_email", "domain_mismatch", "invalid"]) {
  test(`solicitar: 400 ${error} se propaga`, async () => {
    const { fetchImpl } = falso(respuesta(400, { error, issues: ["email"] }))
    assert.deepEqual(await solicitarInforme(pedido, { fetchImpl }), { ok: false, error })
  })
}

test("solicitar: 400 con error desconocido o cuerpo roto es unavailable", async () => {
  for (const res of [respuesta(400, { error: "otra" }), respuesta(400, "no json"), respuesta(400, "null")]) {
    const { fetchImpl } = falso(res)
    assert.deepEqual(await solicitarInforme(pedido, { fetchImpl }), { ok: false, error: "unavailable" })
  }
})

test("solicitar: 500, 401, 503, 404, fetch que tira y 200 raro dan unavailable", async () => {
  for (const res of [respuesta(500, {}), respuesta(401, {}), respuesta(503, {}), respuesta(404, {}), new Error("red")]) {
    const { fetchImpl } = falso(res)
    assert.deepEqual(await solicitarInforme(pedido, { fetchImpl }), { ok: false, error: "unavailable" })
  }
})

test("sin env no llama a fetch", async () => {
  for (const k of Object.keys(ENV)) {
    const prev = process.env[k]
    delete process.env[k]
    const { fetchImpl, llamadas } = falso(respuesta(202, {}))
    assert.deepEqual(await solicitarInforme(pedido, { fetchImpl }), { ok: false, error: "unavailable" })
    assert.deepEqual(await confirmarInforme(TOKEN, { fetchImpl }), { ok: false, error: "unavailable" })
    assert.equal(await estadoInforme(PUBLIC_ID, { fetchImpl }), null)
    assert.equal(llamadas.length, 0, k)
    process.env[k] = prev
  }
})

test("URL base inválida es unavailable sin llamar a fetch", async () => {
  process.env.ACCOUNT_PAGES_API_URL = "no es url"
  const { fetchImpl, llamadas } = falso(respuesta(202, {}))
  assert.deepEqual(await solicitarInforme(pedido, { fetchImpl }), { ok: false, error: "unavailable" })
  assert.equal(llamadas.length, 0)
})

test("confirmar: 200 con publicId, POST /confirm con { token }", async () => {
  const { fetchImpl, llamadas } = falso(respuesta(200, { publicId: PUBLIC_ID }))
  assert.deepEqual(await confirmarInforme(TOKEN, { fetchImpl }), { ok: true, publicId: PUBLIC_ID })
  const { url, init } = llamadas[0]
  assert.equal(url, "https://plataforma.test/api/public/opportunity-reports/innovas/confirm")
  assert.equal(init.method, "POST")
  assert.equal(init.headers.Authorization, `Bearer ${SECRET}`)
  assert.equal(init.cache, "no-store")
  assert.deepEqual(JSON.parse(init.body), { token: TOKEN })
})

test("confirmar: 410 invalid_token", async () => {
  const { fetchImpl } = falso(respuesta(410, { error: "invalid_token" }))
  assert.deepEqual(await confirmarInforme(TOKEN, { fetchImpl }), { ok: false, error: "invalid_token" })
})

test("confirmar: token de forma inválida es invalid_token sin llamar a fetch", async () => {
  const { fetchImpl, llamadas } = falso(respuesta(200, { publicId: PUBLIC_ID }))
  assert.deepEqual(await confirmarInforme("corto", { fetchImpl }), { ok: false, error: "invalid_token" })
  assert.equal(llamadas.length, 0)
})

test("confirmar: 200 con publicId inválido, 500, 401 o fetch que tira dan unavailable", async () => {
  for (const res of [
    respuesta(200, { publicId: "x" }), respuesta(200, {}), respuesta(200, "no json"),
    respuesta(500, {}), respuesta(401, {}), respuesta(503, {}), new Error("red"),
  ]) {
    const { fetchImpl } = falso(res)
    assert.deepEqual(await confirmarInforme(TOKEN, { fetchImpl }), { ok: false, error: "unavailable" })
  }
})

test("estado: GET con bearer y estados válidos", async () => {
  const casos = [
    { status: "pending", step: null, url: null },
    { status: "working", step: "matching", url: null },
    { status: "published", step: null, url: "https://innov.as/x" },
    { status: "failed", step: null, url: null },
  ]
  for (const body of casos) {
    const { fetchImpl, llamadas } = falso(respuesta(200, body))
    assert.deepEqual(await estadoInforme(PUBLIC_ID, { fetchImpl }), body)
    const { url, init } = llamadas[0]
    assert.equal(url, `https://plataforma.test/api/public/opportunity-reports/innovas/status/${PUBLIC_ID}`)
    assert.equal(init.method ?? "GET", "GET")
    assert.equal(init.headers.Authorization, `Bearer ${SECRET}`)
    assert.equal(init.cache, "no-store")
  }
})

test("estado: publicId de forma inválida da null sin llamar a fetch", async () => {
  const { fetchImpl, llamadas } = falso(respuesta(200, { status: "pending", step: null, url: null }))
  for (const id of ["corto", "../x", `${"B".repeat(21)}!`, "B".repeat(23), ""]) {
    assert.equal(await estadoInforme(id, { fetchImpl }), null)
  }
  assert.equal(llamadas.length, 0)
})

test("estado: 404, 401, 503, 500 y fetch que tira dan null", async () => {
  for (const res of [respuesta(404, {}), respuesta(401, {}), respuesta(503, {}), respuesta(500, {}), new Error("red")]) {
    const { fetchImpl } = falso(res)
    assert.equal(await estadoInforme(PUBLIC_ID, { fetchImpl }), null)
  }
})

test("estado: respuestas con forma rara dan null", async () => {
  const raras = [
    "no json", "null", "[]", {}, { status: "otro", step: null, url: null },
    { status: "working", step: "inventado", url: null },
    { status: "working", step: 3, url: null },
    { status: "published", step: null, url: 5 },
    { status: "published", step: null, url: "javascript:alert(1)" },
    { status: "pending" },
  ]
  for (const body of raras) {
    const { fetchImpl } = falso(respuesta(200, body))
    assert.equal(await estadoInforme(PUBLIC_ID, { fetchImpl }), null, JSON.stringify(body))
  }
})

test("no loguea secreto, token ni email", async () => {
  const logs = []
  const original = console.error
  console.error = (...a) => logs.push(a.join(" "))
  try {
    for (const res of [respuesta(500, {}), new Error(`falló ${SECRET}`)]) {
      const { fetchImpl } = falso(res)
      await solicitarInforme(pedido, { fetchImpl })
      await confirmarInforme(TOKEN, { fetchImpl })
      await estadoInforme(PUBLIC_ID, { fetchImpl })
    }
  } finally {
    console.error = original
  }
  const todo = logs.join("\n")
  for (const secreto of [SECRET, TOKEN, pedido.email]) assert.ok(!todo.includes(secreto))
})

test("solicitar sin configuración: loguea que falta, sin ningún valor de env, y no toca la red", async () => {
  for (const falta of Object.keys(ENV)) {
    const valor = process.env[falta]
    delete process.env[falta]
    const logs = []
    const original = console.error
    console.error = (...a) => logs.push(a.join(" "))
    let r
    const { fetchImpl, llamadas } = falso(respuesta(202, { ok: true }))
    try {
      r = await solicitarInforme(pedido, { fetchImpl })
    } finally {
      console.error = original
      process.env[falta] = valor
    }
    assert.deepEqual(r, { ok: false, error: "unavailable" }, falta)
    assert.equal(llamadas.length, 0, falta)
    assert.deepEqual(logs, ["informe: falta configuración"], falta)
    for (const v of Object.values(ENV)) assert.ok(!logs.join("\n").includes(v), falta)
  }
})
