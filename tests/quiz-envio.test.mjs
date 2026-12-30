import { test, beforeEach, afterEach } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { registerHooks } from "node:module"
import { armarPedido, solicitarPlan } from "../lib/informe-remoto.ts"
import { contactoFormSchema, informeFormSchema } from "../content/informe/index.ts"
import { fichaDe, quiz } from "../content/quiz/index.ts"
import { OPCIONES, PREGUNTAS, RUBROS } from "../lib/quiz.ts"

// La server action usa el alias "@/" y BotID, que node no resuelve solo. BotID se reemplaza por uno que decide cada test.
const RAIZ = new URL("../", import.meta.url)
registerHooks({
  resolve(especificador, contexto, siguiente) {
    if (especificador === "botid/server") {
      return { url: "data:text/javascript,export const checkBotId = () => globalThis.__botid()", shortCircuit: true }
    }
    if (!especificador.startsWith("@/")) return siguiente(especificador, contexto)
    const base = especificador.slice(2)
    const ruta = [`${base}.ts`, `${base}/index.ts`].find((r) => existsSync(new URL(r, RAIZ)))
    return siguiente(new URL(ruta, RAIZ).href, contexto)
  },
})
const { enviarQuiz } = await import("../app/[lang]/informe/actions.ts")

const ENV = {
  ACCOUNT_PAGES_API_URL: "https://plataforma.test/",
  ACCOUNT_PAGES_TENANT: "innovas",
  OPPORTUNITY_REPORTS_WRITE_SECRET: "secreto-de-escritura",
}
const guardado = {}
const fetchOriginal = globalThis.fetch
const errorOriginal = console.error
let logs = []
let llamadas = []

/** Reemplaza la red por una respuesta fija. */
const responde = (status, body = {}) => {
  globalThis.fetch = async (url, init) => {
    llamadas.push({ url, init, cuerpo: JSON.parse(init.body) })
    if (status instanceof Error) throw status
    return new Response(JSON.stringify(body), { status })
  }
}

beforeEach(() => {
  for (const k of Object.keys(ENV)) {
    guardado[k] = process.env[k]
    process.env[k] = ENV[k]
  }
  logs = []
  llamadas = []
  console.error = (...a) => logs.push(a.join(" "))
  globalThis.__botid = async () => ({ isBot: false })
  responde(202, { ok: true })
})
afterEach(() => {
  for (const k of Object.keys(ENV)) {
    if (guardado[k] === undefined) delete process.env[k]
    else process.env[k] = guardado[k]
  }
  console.error = errorOriginal
  globalThis.fetch = fetchOriginal
})

const ANSWERS = {
  rubro: "salud",
  tamano: "50_a_200",
  rol: "dueno_ceo",
  uso_ia: 1,
  criterio: 0,
  datos: 2,
  reglas: 3,
  tarea: "gestionar-turnos",
  frecuencia: "diaria",
  freno: "tiempo",
  plazo: "3_meses",
  decide: "yo",
}
const OTRO = { ...ANSWERS, rubro: "otro", rubroTexto: "  Hotelería ", tarea: "responder-consultas" }
const CONTACTO = { nombre: "Ana Pérez", email: "ana@acme.com.ar", empresa: "Acme", web: "https://acme.com.ar" }
const SIN_LINK = { origen: null, codigo: null }
const armar = (r, link = SIN_LINK) => armarPedido(r, CONTACTO, link, "es")
const sin = (r, clave) => Object.fromEntries(Object.entries(r).filter(([k]) => k !== clave))

test("armarPedido: el cuerpo exacto que espera la plataforma, sin nivel", () => {
  assert.deepEqual(armarPedido({ ...ANSWERS, nota: "  Los precios \n" }, CONTACTO, { origen: "linkedin", codigo: "Ab_1-x" }, "en"), {
    quizVersion: 1,
    locale: "en",
    name: "Ana Pérez",
    email: "ana@acme.com.ar",
    company: "Acme",
    website: "https://acme.com.ar",
    answers: ANSWERS,
    note: "Los precios",
    source: "linkedin",
    sourceCode: "Ab_1-x",
  })
})

test("armarPedido: lo que no tiene valor no viaja", () => {
  const claves = ["answers", "company", "email", "locale", "name", "quizVersion", "website"]
  for (const nota of [undefined, "", "  \n "]) assert.deepEqual(Object.keys(armar({ ...ANSWERS, nota })).sort(), claves)
})

test("armarPedido: verticalText va recortado, solo y siempre con otro", () => {
  const { verticalText, answers } = armar(OTRO)
  assert.equal(verticalText, "Hotelería")
  assert.deepEqual(answers, sin(OTRO, "rubroTexto"))
  assert.ok(!("verticalText" in armar({ ...ANSWERS, rubroTexto: "Hotelería" })))
  for (const rubroTexto of [undefined, "", " a ", "www.x.com", "a@b", 3]) assert.equal(armar({ ...OTRO, rubroTexto }), null)
})

test("armarPedido: null si falta cualquier respuesta obligatoria", () => {
  assert.equal(armar(sin(ANSWERS, "freno")), null)
  for (const id of PREGUNTAS.filter((p) => p !== "nota")) assert.equal(armar(sin(ANSWERS, id)), null, id)
})

test("armarPedido: null si una respuesta no vale", () => {
  for (const id of [...Object.keys(OPCIONES), "rubro", "tarea", "nota"]) {
    for (const malo of [null, "inventada", 4, -1, 0.5, "1", {}, ["yo"], true]) {
      if (id === "nota" && typeof malo === "string") continue
      assert.equal(armar({ ...ANSWERS, [id]: malo }), null, `${id}: ${JSON.stringify(malo)}`)
    }
  }
})

test("armarPedido: la tarea tiene que ser de la ficha del rubro", () => {
  assert.equal(armar({ ...ANSWERS, tarea: "ver-rentabilidad" }), null)
  for (const rubro of RUBROS)
    for (const locale of ["es", "en"])
      for (const { id } of fichaDe(rubro, locale).oportunidades)
        assert.equal(armarPedido({ ...OTRO, rubro, tarea: id }, CONTACTO, SIN_LINK, locale)?.answers.tarea, id)
})

test("armarPedido: rubroTexto y nota se cuentan en caracteres Unicode", () => {
  assert.equal(armar({ ...OTRO, rubroTexto: "🏨".repeat(80) }).verticalText, "🏨".repeat(80))
  assert.equal(armar({ ...OTRO, rubroTexto: "🏨".repeat(81) }), null)
  assert.equal(armar({ ...OTRO, rubroTexto: "🏨" }), null)
  assert.equal(armar({ ...ANSWERS, nota: "🏨".repeat(500) }).note, "🏨".repeat(500))
  assert.equal(armar({ ...ANSWERS, nota: "🏨".repeat(501) }), null)
})

test("armarPedido: un link con valores raros no frena el pedido ni viaja", () => {
  for (const link of [null, undefined, 3, "x", [], { origen: "tiktok", codigo: "a b" }, { origen: {}, codigo: ["x"] }, { codigo: "a".repeat(65) }]) {
    const pedido = armar(ANSWERS, link)
    assert.ok(pedido && !("source" in pedido) && !("sourceCode" in pedido), JSON.stringify(link))
  }
})

test("solicitarPlan: misma dirección que el informe, POST con bearer y el pedido tal cual", async () => {
  const pedido = armar(ANSWERS)
  assert.deepEqual(await solicitarPlan(pedido), { ok: true })
  const { url, init, cuerpo } = llamadas[0]
  assert.equal(url, "https://plataforma.test/api/public/opportunity-reports/innovas")
  assert.equal(init.method, "POST")
  assert.equal(init.headers.Authorization, `Bearer ${ENV.OPPORTUNITY_REPORTS_WRITE_SECRET}`)
  assert.deepEqual(cuerpo, pedido)
})

test("solicitarPlan: propaga los errores del pedido y lo demás es unavailable", async () => {
  for (const error of ["free_email", "domain_mismatch", "invalid"]) {
    responde(400, { error })
    assert.deepEqual(await solicitarPlan(armar(ANSWERS)), { ok: false, error })
  }
  for (const status of [500, 401, new Error("red")]) {
    responde(status)
    assert.deepEqual(await solicitarPlan(armar(ANSWERS)), { ok: false, error: "unavailable" })
  }
})

test("contactoFormSchema: las mismas reglas que el informe, con los mensajes del quiz", () => {
  const informe = { ...CONTACTO, rubro: "seguros", tamano: "50 a 200" }
  const resumen = (r) => (r.success ? r.data : r.error.issues.map((i) => i.path[0]))
  const casos = [
    {},
    { web: "acme.com.ar" },
    { nombre: "" },
    { nombre: "www.acme.com" },
    { empresa: "a".repeat(121) },
    { email: "ana" },
    { email: "a@b.com, c@d.com" },
    { web: "ftp://acme.com" },
    { web: "acme" },
  ]
  for (const locale of ["es", "en"]) {
    for (const cambio of casos) {
      const delInforme = resumen(informeFormSchema(locale).safeParse({ ...informe, ...cambio }))
      const esperado = Array.isArray(delInforme) ? delInforme : sin(sin(delInforme, "rubro"), "tamano")
      assert.deepEqual(resumen(contactoFormSchema(locale).safeParse({ ...CONTACTO, ...cambio })), esperado, JSON.stringify(cambio))
    }
    const r = contactoFormSchema(locale).safeParse({ nombre: "", email: "ana", empresa: "", web: "" })
    const e = quiz[locale].errores
    assert.deepEqual(r.error.issues.map((i) => i.message), [e.nombreRequerido, e.emailInvalido, e.empresaRequerida, e.webRequerida])
  }
})

const enviar = (cambio = {}, locale = "es") => enviarQuiz({ respuestas: ANSWERS, contacto: CONTACTO, link: SIN_LINK, ...cambio }, locale)

test("enviarQuiz: manda un pedido con la web completada", async () => {
  assert.deepEqual(await enviar({ contacto: { ...CONTACTO, web: "acme.com.ar" } }), { ok: true })
  assert.equal(llamadas.length, 1)
  assert.deepEqual(llamadas[0].cuerpo, armar(ANSWERS))
})

test("enviarQuiz: BotID va primero, y un bot no llega a la plataforma ni a la validación", async () => {
  const { generico } = quiz.es.errores
  globalThis.__botid = async () => ({ isBot: true })
  assert.deepEqual(await enviar({ respuestas: null, contacto: null }), { ok: false, mensaje: generico })
  assert.deepEqual(await enviar(), { ok: false, mensaje: generico })
  globalThis.__botid = async () => {
    throw new Error("botid caído")
  }
  assert.deepEqual(await enviar(), { ok: false, mensaje: generico })
  assert.equal(llamadas.length, 0)
})

test("enviarQuiz: ninguna forma rara tira ni llega a la plataforma", async () => {
  const { revisar } = quiz.es.errores
  const raros = [undefined, null, 3, "x", [], {}, new Map(), new FormData(), Promise.resolve(ANSWERS), Object.create(null)]
  for (const raro of raros) {
    assert.deepEqual(await enviar({ respuestas: raro }), { ok: false, mensaje: revisar })
    assert.deepEqual(await enviar({ contacto: raro }), { ok: false, mensaje: revisar })
    assert.equal((await enviarQuiz(raro, "es")).ok, false)
  }
  assert.equal(llamadas.length, 0)
  for (const raro of raros) assert.deepEqual(await enviar({ link: raro }), { ok: true })
  for (const locale of [undefined, null, {}, "__proto__"]) {
    assert.deepEqual(await enviar({ respuestas: null }, locale), { ok: false, mensaje: revisar })
  }
})

test("enviarQuiz: cada error de la plataforma con su mensaje, en los dos idiomas", async () => {
  for (const locale of ["es", "en"]) {
    const e = quiz[locale].errores
    for (const [status, error, esperado] of [
      [400, "free_email", { ok: false, campo: "email", mensaje: e.emailGratuito }],
      [400, "domain_mismatch", { ok: false, campo: "email", mensaje: e.emailOtroDominio }],
      [400, "invalid", { ok: false, mensaje: e.revisar }],
      [500, "x", { ok: false, mensaje: e.generico }],
    ]) {
      responde(status, { error })
      assert.deepEqual(await enviar({}, locale), esperado)
    }
  }
})

test("ningún log lleva el contacto, una respuesta ni el secreto", async () => {
  const respuestas = { ...OTRO, nota: "Una nota privada" }
  for (const status of [500, 400, new Error(`falló ${JSON.stringify({ respuestas, CONTACTO, ENV })}`)]) {
    responde(status)
    await enviar({ respuestas })
  }
  globalThis.__botid = async () => {
    throw new Error(`${CONTACTO.email} ${CONTACTO.empresa}`)
  }
  await enviar({ respuestas })
  assert.equal(logs.length, 4)
  const textos = [...Object.values(CONTACTO), ...Object.values(respuestas), ENV.OPPORTUNITY_REPORTS_WRITE_SECRET]
  for (const texto of textos.filter((t) => typeof t === "string")) assert.ok(!logs.join("\n").includes(texto.trim()), texto)
})

test("el formulario declara una action sin parámetros y POST: el contacto nunca va a una URL", () => {
  const tsx = readFileSync(new URL("../components/quiz/contacto.tsx", import.meta.url), "utf8")
  assert.match(tsx, /<form action=\{pathFor\("\/informe", locale\)\} method="post"/)
})

test("la política de privacidad se abre en otra pestaña y lo avisa: el contacto escrito no se pierde", () => {
  const tsx = readFileSync(new URL("../components/quiz/contacto.tsx", import.meta.url), "utf8")
  assert.match(tsx, /<a href=\{c\.privacidad\.href\} target="_blank" rel="noopener noreferrer"/)
  assert.match(tsx, /sr-only"> \(\{plan\[locale\]\.nuevaPestana\}\)/)
})
