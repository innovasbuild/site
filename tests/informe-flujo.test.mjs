import { test } from "node:test"
import assert from "node:assert/strict"
import {
  destinoDelLink,
  arrancarInforme,
  vistaDelEstado,
  AVISO_MAIL_MS,
  CORTE_MS,
} from "../lib/informe-flujo.ts"

const TOKEN = "Ab3_-".repeat(8) + "xyz" // 43 caracteres
const ID = "C".repeat(22)

test("destinoDelLink: token válido en inglés va a la espera con la cookie del token", () => {
  const { cookie, location } = destinoDelLink(TOKEN, "en")
  assert.equal(location, "/en/opportunity-report/generate")
  for (const parte of [`informe_token=${TOKEN}`, "HttpOnly", "Secure", "SameSite=Lax", "Max-Age=900", "Path=/"]) {
    assert.ok(cookie.includes(parte), parte)
  }
})

test("destinoDelLink: español por defecto y cualquier otro idioma cae en español", () => {
  assert.equal(destinoDelLink(TOKEN, null).location, "/informe/generar")
  assert.equal(destinoDelLink(TOKEN, "es").location, "/informe/generar")
  assert.equal(destinoDelLink(TOKEN, "fr").location, "/informe/generar")
  assert.equal(destinoDelLink(TOKEN, "EN").location, "/informe/generar")
})

test("destinoDelLink: token con forma inválida no setea cookie y vuelve al formulario", () => {
  assert.deepEqual(destinoDelLink("x", null), { cookie: null, location: "/informe" })
  assert.deepEqual(destinoDelLink("x", "en"), { cookie: null, location: "/en/opportunity-report" })
  for (const malo of [TOKEN + "a", TOKEN.slice(1), TOKEN.slice(1) + ";", TOKEN.slice(1) + "=", ""]) {
    assert.equal(destinoDelLink(malo, "es").cookie, null, malo)
  }
})

const confirmarQueFalla = () => {
  throw new Error("no debería confirmar")
}

test("arrancarInforme: con id ya guardado y sin token lo devuelve sin confirmar", async () => {
  assert.deepEqual(await arrancarInforme({ token: null, id: ID, confirmar: confirmarQueFalla }), { id: ID })
})

test("arrancarInforme: un token nuevo manda sobre un id viejo de otro pedido", async () => {
  const OTRO = "D".repeat(22)
  const confirmar = async () => ({ ok: true, publicId: OTRO })
  assert.deepEqual(await arrancarInforme({ token: TOKEN, id: ID, confirmar }), { id: OTRO })
  // Con el token vencido o inválido, el id guardado sigue sirviendo; sin id es link_usado.
  const vencido = async () => ({ ok: false, error: "invalid_token" })
  assert.deepEqual(await arrancarInforme({ token: TOKEN, id: ID, confirmar: vencido }), { id: ID })
  // Con la plataforma caída se reintenta, no se muestra un informe viejo.
  const caida = async () => ({ ok: false, error: "unavailable" })
  assert.deepEqual(await arrancarInforme({ token: TOKEN, id: ID, confirmar: caida }), { error: "unavailable" })
})

test("arrancarInforme: sin token ni id da sin_link", async () => {
  assert.deepEqual(await arrancarInforme({ token: null, id: null, confirmar: confirmarQueFalla }), { error: "sin_link" })
  // Un id con forma inválida cuenta como ausente.
  assert.deepEqual(await arrancarInforme({ token: null, id: "nope", confirmar: confirmarQueFalla }), { error: "sin_link" })
})

test("arrancarInforme: con token confirma y devuelve el id", async () => {
  const pedidos = []
  const r = await arrancarInforme({
    token: TOKEN,
    id: null,
    confirmar: async (t) => {
      pedidos.push(t)
      return { ok: true, publicId: ID }
    },
  })
  assert.deepEqual(r, { id: ID })
  assert.deepEqual(pedidos, [TOKEN])
})

test("arrancarInforme: invalid_token da link_usado", async () => {
  const r = await arrancarInforme({ token: TOKEN, id: null, confirmar: async () => ({ ok: false, error: "invalid_token" }) })
  assert.deepEqual(r, { error: "link_usado" })
})

test("arrancarInforme: unavailable no es link_usado y se puede reintentar (el canje es idempotente)", async () => {
  let intentos = 0
  const confirmar = async () => {
    intentos++
    return intentos === 1 ? { ok: false, error: "unavailable" } : { ok: true, publicId: ID }
  }
  assert.deepEqual(await arrancarInforme({ token: TOKEN, id: null, confirmar }), { error: "unavailable" })
  assert.deepEqual(await arrancarInforme({ token: TOKEN, id: null, confirmar }), { id: ID })
})

test("vistaDelEstado: published con url redirige; sin url sigue esperando", () => {
  assert.deepEqual(vistaDelEstado({ status: "published", step: "validating", url: "https://x.io/r" }), {
    tipo: "listo",
    url: "https://x.io/r",
  })
  assert.deepEqual(vistaDelEstado({ status: "published", step: "validating", url: null }), { tipo: "esperando", paso: 4 })
})

test("vistaDelEstado: failed deja de esperar; pending y working siguen el paso", () => {
  assert.deepEqual(vistaDelEstado({ status: "failed", step: "drafting", url: null }), { tipo: "fallo" })
  assert.deepEqual(vistaDelEstado({ status: "pending", step: null, url: null }), { tipo: "esperando", paso: 0 })
  assert.deepEqual(vistaDelEstado({ status: "working", step: "matching", url: null }), { tipo: "esperando", paso: 2 })
  // Sin respuesta (null) se sigue esperando sin retroceder ni avanzar.
  assert.equal(vistaDelEstado(null), null)
})

test("tiempos: aviso de mail a los 3 minutos y corte a los 10", () => {
  assert.equal(AVISO_MAIL_MS, 3 * 60_000)
  assert.equal(CORTE_MS, 10 * 60_000)
})
