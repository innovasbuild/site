import { test } from "node:test"
import assert from "node:assert/strict"
import {
  destinoDelLink,
  arrancarInforme,
  vistaDelEstado,
  decidirEspera,
  conSeguimiento,
  GUARDA_SEGUIMIENTO,
  REGISTRO_SEGUIMIENTO,
} from "../lib/informe-flujo.ts"
import { informe } from "../content/informe/index.ts"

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

const MIN = 60_000
const esperando = { tipo: "esperando", paso: 1 }

test("decidirEspera: antes de los 3 minutos consulta sin aviso", () => {
  assert.deepEqual(decidirEspera(0, null), { tipo: "esperando", aviso: false })
  assert.deepEqual(decidirEspera(3 * MIN - 1, esperando), { tipo: "esperando", aviso: false })
})

test("decidirEspera: desde los 3 minutos avisa del mail y sigue consultando", () => {
  assert.deepEqual(decidirEspera(3 * MIN, esperando), { tipo: "esperando", aviso: true })
  assert.deepEqual(decidirEspera(10 * MIN - 1, null), { tipo: "esperando", aviso: true })
})

test("decidirEspera: a los 10 minutos corta (deja de consultar)", () => {
  assert.deepEqual(decidirEspera(10 * MIN, esperando), { tipo: "cortado" })
  assert.deepEqual(decidirEspera(60 * MIN, null), { tipo: "cortado" })
})

test("decidirEspera: listo y fallo mandan sobre el tiempo", () => {
  const listo = { tipo: "listo", url: "https://x.io/r" }
  assert.deepEqual(decidirEspera(1 * MIN, listo), listo)
  assert.deepEqual(decidirEspera(11 * MIN, listo), listo)
  assert.deepEqual(decidirEspera(1 * MIN, { tipo: "fallo" }), { tipo: "fallo" })
})

test("conSeguimiento: la espera del informe (es y en) no carga trackers; el resto sí", () => {
  for (const p of ["/informe/generar", "/informe/generar/", "/en/opportunity-report/generate"]) {
    assert.equal(conSeguimiento(p), false, p)
  }
  for (const p of ["/", "/informe", "/en/opportunity-report", "/servicios"]) assert.equal(conSeguimiento(p), true, p)
})

test("GUARDA_SEGUIMIENTO: el JS que va en los scripts del layout decide igual que conSeguimiento", () => {
  const guarda = new Function("location", `return ${GUARDA_SEGUIMIENTO}`)
  for (const p of ["/informe/generar", "/informe/generar/", "/en/opportunity-report/generate", "/", "/informe", "/en"]) {
    assert.equal(guarda({ pathname: p }), conSeguimiento(p), p)
  }
})

test("conSeguimiento con publicPath (lo que usa <Seguimiento />): las rutas internas de la espera tampoco cargan", async () => {
  const { publicPath } = await import("../lib/i18n.ts")
  for (const p of ["/es/informe/generar", "/en/informe/generar"]) assert.equal(conSeguimiento(publicPath(p)), false, p)
  for (const p of ["/es/contacto", "/contacto", "/en/contact"]) assert.equal(conSeguimiento(publicPath(p)), true, p)
})

// Corre el registro de trackers del layout en un window falso, con la ruta del documento.
const registro = (pathname) => {
  const window = {}
  const location = { pathname }
  new Function("window", "location", REGISTRO_SEGUIMIENTO)(window, location)
  return { seg: window.__seguimiento, location }
}

test("REGISTRO_SEGUIMIENTO: en una página normal cada tracker corre al registrarse, una sola vez", () => {
  const { seg } = registro("/contacto")
  const corridas = []
  seg.registrar("ga", () => corridas.push("ga"))
  seg.registrar("hs", () => corridas.push("hs"))
  seg.cargar()
  seg.cargar()
  assert.deepEqual(corridas, ["ga", "hs"])
})

test("REGISTRO_SEGUIMIENTO: en la espera no corre nada hasta que una navegación a otra página llama a cargar()", () => {
  const { seg, location } = registro("/en/opportunity-report/generate")
  const corridas = []
  seg.registrar("ga", () => corridas.push("ga"))
  seg.registrar("apollo", () => corridas.push("apollo"))
  assert.deepEqual(corridas, [])
  location.pathname = "/en/contact" // navegación con next/link: mismo documento
  seg.cargar()
  seg.cargar()
  assert.deepEqual(corridas, ["ga", "apollo"])
  // Un script que se registra después (afterInteractive) corre en el acto si la ruta ya lo permite.
  seg.registrar("hs", () => corridas.push("hs"))
  assert.deepEqual(corridas, ["ga", "apollo", "hs"])
})

test("REGISTRO_SEGUIMIENTO: un segundo registro del mismo documento no pisa el estado", () => {
  const window = {}
  const location = { pathname: "/" }
  new Function("window", "location", REGISTRO_SEGUIMIENTO)(window, location)
  const primero = window.__seguimiento
  new Function("window", "location", REGISTRO_SEGUIMIENTO)(window, location)
  assert.equal(window.__seguimiento, primero)
})

test("anuncio del paso para lectores de pantalla, en los dos idiomas", () => {
  assert.equal(informe.es.generar.anuncioPaso(2, 5, "Identificando tu rubro"), "Paso 2 de 5: Identificando tu rubro")
  assert.equal(informe.en.generar.anuncioPaso(2, 5, "Identifying your industry"), "Step 2 of 5: Identifying your industry")
})

test("textos de link vencido y de fallo: sin promesas de mail, con link para volver a pedir o escribir", () => {
  const { es, en } = informe
  assert.match(es.generar.errores.linkUsado.texto, /ya no es válido/)
  assert.match(es.generar.errores.linkUsado.texto, /72 horas/)
  assert.match(en.generar.errores.linkUsado.texto, /no longer valid/)
  assert.match(en.generar.errores.linkUsado.texto, /72 hours/)
  for (const t of [es.generar.errores.fallo.texto, en.generar.errores.fallo.texto]) {
    assert.doesNotMatch(t, /mail|email/i)
  }
  for (const t of [es.generar.errores, en.generar.errores]) {
    assert.ok(t.linkUsado.link && t.fallo.link)
  }
})
