import { readFileSync } from "node:fs"
import { test } from "node:test"
import assert from "node:assert/strict"
import {
  destinoDelLink,
  arrancarInforme,
  vistaDelEstado,
  decidirEspera,
  nivelSeguimiento,
  puedeCorrer,
  hayQueRecargar,
  REGISTRO_SEGUIMIENTO,
  PASOS,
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

const RUTAS = {
  nada: [
    "/informe/generar", "/informe/generar/", "/en/opportunity-report/generate",
    "/es/informe/generar", "/en/informe/generar",
  ],
  "solo-ga": [
    "/informe", "/informe/", "/en/opportunity-report", "/es/informe", "/en/informe",
    "/central-ia/presentacion/estudio-ejemplo-7k2m", "/central-ia/presentacion/estudio-ejemplo-7k2m/",
    "/en/ai-central/overview/sample-firm-7k2m",
    "/es/central-ia/presentacion/estudio-ejemplo-7k2m", "/en/central-ia/presentacion/sample-firm-7k2m",
    // Mal escrita responde 404, pero la dirección igual lleva la empresa.
    "/central-ia/presentacion/Estudio-Ejemplo-7k2m", "/central-ia/presentacion/estudio/otra",
  ],
  todo: [
    "/", "/en", "/servicios", "/contacto", "/en/contact", "/es/contacto", "/central-ia", "/informes",
    "/central-ia/presentacion", "/central-ia/presentacion/", "/en/ai-central/overview", "/en/ai-central/overview/",
  ],
}
const casos = Object.entries(RUTAS).flatMap(([nivel, rutas]) => rutas.map((ruta) => [ruta, nivel]))

test("nivelSeguimiento por ruta, pública e interna, en los dos idiomas", async () => {
  const { publicPath } = await import("../lib/i18n.ts")
  for (const [ruta, nivel] of casos) {
    assert.equal(nivelSeguimiento(ruta), nivel, ruta)
    assert.equal(nivelSeguimiento(publicPath(ruta)), nivel, `publicPath(${ruta})`)
  }
})

const TRACKERS = ["ga", "hs", "clarity", "apollo"]

test("en solo-ga corre ga y no corren hs, clarity ni apollo", () => {
  assert.deepEqual(TRACKERS.filter((t) => puedeCorrer(t, "todo", false)), TRACKERS)
  assert.deepEqual(TRACKERS.filter((t) => puedeCorrer(t, "solo-ga", false)), ["ga"])
  assert.deepEqual(TRACKERS.filter((t) => puedeCorrer(t, "nada", false)), [])
})

test("hayQueRecargar: si ya corrió algo que la ruta nueva no permite, también en la espera", () => {
  const plan = "/central-ia/presentacion/estudio-ejemplo-7k2m"
  assert.equal(hayQueRecargar("/informe", { ga: true, clarity: true }, false), true)
  assert.equal(hayQueRecargar(plan, { ga: true, hs: true }, false), true)
  assert.equal(hayQueRecargar("/informe", { ga: true }, false), false)
  assert.equal(hayQueRecargar("/informe", { ga: true, clarity: false }, false), false)
  assert.equal(hayQueRecargar("/informe/generar", { ga: true }, false), true)
  assert.equal(hayQueRecargar("/contacto", { ga: true, hs: true, clarity: true, apollo: true }, false), false)
  for (const [ruta] of casos) assert.equal(hayQueRecargar(ruta, {}, false), false, ruta)
})

// Corre el registro de trackers del layout en un window falso, con la ruta del documento.
const registro = (pathname, { registrar = true } = {}) => {
  const oyentes = {}
  const window = { addEventListener: (tipo, fn) => (oyentes[tipo] = fn) }
  const location = { pathname, search: "", origin: "https://innov.as", recargas: 0, reload: () => location.recargas++ }
  new Function("window", "location", REGISTRO_SEGUIMIENTO)(window, location)
  const seg = window.__seguimiento
  const corridas = []
  if (registrar) for (const t of TRACKERS) seg.registrar(t, () => corridas.push(t))
  return { seg, location, window, oyentes, corridas }
}

test("el JS generado para el layout decide igual que nivelSeguimiento", () => {
  for (const [ruta, nivel] of casos) {
    const { seg, corridas } = registro(ruta)
    assert.equal(seg.nivel(ruta), nivelSeguimiento(ruta), ruta)
    assert.deepEqual(corridas, TRACKERS.filter((t) => puedeCorrer(t, nivel, false)), ruta)
    // Recién cargado, un documento nunca tiene de qué recargarse: no puede haber un bucle.
    assert.equal(hayQueRecargar(ruta, seg.hechos, false), false, ruta)
  }
})

test("REGISTRO_SEGUIMIENTO: cada tracker corre una sola vez", () => {
  const { seg, corridas } = registro("/contacto")
  seg.cargar()
  seg.cargar()
  assert.deepEqual(corridas, TRACKERS)
})

test("del quiz a /contacto con next/link se cargan los que faltaban, una vez", () => {
  const { seg, location, corridas } = registro("/informe")
  assert.deepEqual(corridas, ["ga"])
  seg.cargar()
  assert.deepEqual(corridas, ["ga"])
  location.pathname = "/contacto"
  seg.cargar()
  seg.cargar()
  assert.deepEqual(corridas, TRACKERS)
})

test("REGISTRO_SEGUIMIENTO: en la espera no corre nada hasta pasar a otra página", () => {
  const { seg, location, corridas } = registro("/en/opportunity-report/generate")
  assert.deepEqual(corridas, [])
  location.pathname = "/en/contact"
  seg.cargar()
  assert.deepEqual(corridas, TRACKERS)
})

test("REGISTRO_SEGUIMIENTO: mientras se espera la recarga no corre ningún tracker y se recarga una vez", () => {
  const { seg, location, window } = registro("/contacto", { registrar: false })
  const corridas = []
  seg.registrar("ga", () => corridas.push("ga"))
  seg.recargar()
  seg.recargar()
  seg.registrar("hs", () => corridas.push("hs"))
  seg.cargar()
  assert.deepEqual(corridas, ["ga"])
  assert.equal(location.recargas, 1)
  // GA4 apagado: al cerrarse el documento mandaría la dirección de la página nueva sin limpiar.
  assert.equal(window["ga-disable-G-K7MEG32VYH"], true)
})

test("REGISTRO_SEGUIMIENTO: un segundo registro del mismo documento no pisa el estado", () => {
  const { window, location, seg } = registro("/")
  new Function("window", "location", REGISTRO_SEGUIMIENTO)(window, location)
  assert.equal(window.__seguimiento, seg)
})

test("REGISTRO_SEGUIMIENTO: un link que entra o sale de una página restringida abre un documento nuevo", () => {
  const plan = "/central-ia/presentacion/estudio-ejemplo-7k2m"
  const clic = (desde, hasta, extra = {}) => {
    const { oyentes } = registro(desde)
    const a = { origin: "https://innov.as", pathname: hasta, search: "", target: "", ...extra }
    oyentes.click({ target: { closest: () => a } })
    return a.target
  }
  // next/link deja pasar los links con target: "_top" es una navegación común en la misma pestaña.
  assert.equal(clic(plan, "/contacto"), "_top")
  assert.equal(clic("/servicios", "/informe"), "_top")
  assert.equal(clic("/informe/generar", "/contacto"), "_top")
  assert.equal(clic("/servicios", "/contacto"), "")
  assert.equal(clic(plan, plan), "", "un ancla de la misma página no recarga")
  assert.equal(clic(plan, "/x", { origin: "https://example.com" }), "")
  assert.equal(clic(plan, "/contacto", { target: "_blank" }), "_blank")
  const { oyentes } = registro(plan)
  oyentes.click({ target: { closest: () => null } })
  oyentes.click({ target: {} })
})

test("REGISTRO_SEGUIMIENTO: una página restringida que vuelve de la caché del navegador se recarga", () => {
  const vuelve = (ruta, persisted) => {
    const { oyentes, window, location } = registro(ruta)
    oyentes.pageshow({ persisted })
    return [location.recargas, window["ga-disable-G-K7MEG32VYH"] === true]
  }
  assert.deepEqual(vuelve("/central-ia/presentacion/estudio-ejemplo-7k2m", true), [1, true])
  assert.deepEqual(vuelve("/central-ia/presentacion/estudio-ejemplo-7k2m", false), [0, false])
  assert.deepEqual(vuelve("/contacto", true), [0, false])
})

test("HubSpot corre en una presentación que lo habilita, antes o después de registrarse, y nada más se suma", () => {
  const ruta = "/central-ia/presentacion/estudio-ejemplo-7k2m"
  const despues = registro(ruta)
  despues.seg.permitirHubspot()
  despues.seg.cargar()
  assert.deepEqual(despues.corridas, ["ga", "hs"])

  const antes = registro(ruta, { registrar: false })
  antes.seg.permitirHubspot()
  for (const t of TRACKERS) antes.seg.registrar(t, () => antes.corridas.push(t))
  assert.deepEqual(antes.corridas, ["ga", "hs"])

  // Con el permiso, haber corrido HubSpot no pide recargar: sería un bucle.
  assert.equal(hayQueRecargar(ruta, antes.seg.hechos, antes.seg.conHubspot()), false)
  assert.equal(hayQueRecargar(ruta, { ga: true, hs: true, clarity: true }, true), true)
})

test("el permiso de HubSpot vale solo para esa dirección: un plan al que se navega recarga", () => {
  const { seg, location } = registro("/central-ia/presentacion/estudio-ejemplo-7k2m")
  seg.permitirHubspot()
  location.pathname = "/central-ia/presentacion/otra-empresa-9x4p"
  assert.equal(seg.conHubspot(), false)
  assert.equal(hayQueRecargar(location.pathname, seg.hechos, seg.conHubspot()), true)
})

test("el permiso de HubSpot no abre la espera", () => {
  const { seg, corridas } = registro("/informe/generar")
  seg.permitirHubspot()
  assert.deepEqual(corridas, [])
})

test("solo la presentación habilita HubSpot, no el plan", () => {
  const src = readFileSync(new URL("../app/[lang]/central-ia/presentacion/[cuenta]/presentacion.tsx", import.meta.url), "utf8")
  assert.match(src, /tipo === "plan" \? \(\s*<Plan p=\{p\} \/>\s*\) : \(\s*<>\s*<Historia p=\{p\} \/>\s*<PermitirHubspot \/>/)
  assert.equal(src.match(/<PermitirHubspot/g).length, 1)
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

test("la espera habla del plan, en los dos idiomas, y conserva sus cinco pasos", () => {
  for (const [idioma, viejo, plan] of [["es", /informe/i, /plan/], ["en", /report/i, /plan/]]) {
    const espera = informe[idioma].generar
    assert.deepEqual(Object.keys(espera.pasos), [...PASOS])
    const textos = JSON.stringify(espera)
    assert.doesNotMatch(textos, viejo, idioma)
    for (const t of [espera.pasos.validating, espera.eyebrow, espera.title, espera.listo, espera.avisoMail, espera.errores.sinLink, espera.errores.linkUsado.link, espera.errores.noDisponible, espera.errores.fallo.texto]) {
      assert.match(t, plan, idioma)
    }
  }
})
