import { test, afterEach } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { REGISTRO_SEGUIMIENTO } from "../lib/informe-flujo.ts"
import { fijarPagina, medir, medirPlan, paginaLimpia, PAGINA_GA, recorridoQuiz } from "../lib/medicion.ts"

const ORIGEN = "https://innov.as"
const PLAN = `${ORIGEN}/central-ia/presentacion/estudio-ejemplo-7k2m`
const PLAN_LIMPIO = { page_location: `${ORIGEN}/central-ia/presentacion`, page_title: "Plan de IA" }
const PLAN_LIMPIO_EN = { page_location: `${ORIGEN}/en/ai-central/overview`, page_title: "Plan de IA" }

test("paginaLimpia saca rubro, origen y código", () => {
  assert.deepEqual(paginaLimpia(`${ORIGEN}/informe?rubro=salud&origen=mail&c=x9#a`), { page_location: `${ORIGEN}/informe` })
  assert.deepEqual(paginaLimpia(`${ORIGEN}/en/opportunity-report?c=x9`), { page_location: `${ORIGEN}/en/opportunity-report` })
})

test("paginaLimpia saca empresa y código del plan, en la dirección y en el título", () => {
  assert.deepEqual(paginaLimpia(PLAN), PLAN_LIMPIO)
  assert.deepEqual(paginaLimpia(`${PLAN}/?utm_content=estudio#primera`), PLAN_LIMPIO)
  assert.deepEqual(paginaLimpia(`${ORIGEN}/es/central-ia/presentacion/estudio-ejemplo-7k2m`), PLAN_LIMPIO)
  assert.deepEqual(paginaLimpia(`${ORIGEN}/en/ai-central/overview/sample-firm-7k2m`), PLAN_LIMPIO_EN)
  assert.deepEqual(paginaLimpia(`${ORIGEN}/en/central-ia/presentacion/sample-firm-7k2m`), PLAN_LIMPIO_EN)
})

// Lo que el script del layout le fija a GA4 al cargar, con la dirección y el referente del documento.
const paginaGA = (href, referrer = "") => {
  const url = new URL(href)
  const window = { addEventListener() {} }
  const location = { href, pathname: url.pathname, origin: url.origin }
  new Function("window", "location", REGISTRO_SEGUIMIENTO)(window, location)
  return new Function("window", "location", "document", `return ${PAGINA_GA}`)(window, location, { referrer })
}

test("PAGINA_GA: en el quiz y en los planes fija lo mismo que paginaLimpia", () => {
  for (const url of [PLAN, `${PLAN}?a=1#b`, `${ORIGEN}/informe?c=x9`, `${ORIGEN}/en/central-ia/presentacion/sample-firm-7k2m`]) {
    assert.deepEqual(paginaGA(url), paginaLimpia(url), url)
  }
})

test("PAGINA_GA: una página normal se mide como siempre, con sus parámetros de campaña", () => {
  assert.deepEqual(paginaGA(`${ORIGEN}/contacto?utm_source=mail`), {})
  assert.deepEqual(paginaGA(`${ORIGEN}/contacto`, "https://www.google.com/"), {})
  assert.deepEqual(paginaGA(`${ORIGEN}/contacto`, `${ORIGEN}/servicios?a=1`), {})
})

test("PAGINA_GA: el referente nunca lleva la empresa ni el código", () => {
  assert.deepEqual(paginaGA(`${ORIGEN}/contacto`, PLAN), { page_referrer: PLAN_LIMPIO.page_location })
  assert.deepEqual(paginaGA(PLAN, `${ORIGEN}/informe?c=x9`), { ...PLAN_LIMPIO, page_referrer: `${ORIGEN}/informe` })
})

afterEach(() => delete globalThis.window)

test("fijarPagina: al navegar sin cambiar de documento limpia la página nueva y suelta la anterior", () => {
  const llamadas = []
  globalThis.window = { gtag: (...a) => llamadas.push(a) }
  const suelta = { page_location: undefined, page_title: undefined }
  fijarPagina(PLAN)
  fijarPagina(`${ORIGEN}/informe?c=x9`)
  fijarPagina(`${ORIGEN}/contacto?utm_source=mail`)
  assert.deepEqual(llamadas, [
    ["set", PLAN_LIMPIO],
    ["set", { ...suelta, page_location: `${ORIGEN}/informe` }],
    ["set", suelta],
  ])
  globalThis.window = {}
  fijarPagina(PLAN)
})

test("medir manda el evento con sus parámetros", () => {
  const llamadas = []
  globalThis.window = { gtag: (...a) => llamadas.push(a) }
  medir("agenda_click", { method: "plan" })
  medir("quiz_start")
  assert.deepEqual(llamadas, [["event", "agenda_click", { method: "plan" }], ["event", "quiz_start", {}]])
})

test("medir descarta un parámetro fuera de la lista", () => {
  const llamadas = []
  globalThis.window = { gtag: (...a) => llamadas.push(a) }
  medir("generate_lead", { method: "quiz", email: "a@b.co", question_id: undefined })
  assert.deepEqual(llamadas, [["event", "generate_lead", { method: "quiz" }]])
})

test("medir nunca rompe la página: sin window, sin gtag o con un gtag que falla no hace nada", () => {
  medir("plan_view")
  globalThis.window = {}
  medir("plan_view")
  globalThis.window = { gtag: () => { throw new Error("bloqueado") } }
  medir("plan_view")
})

/** Los eventos que recibe GA4 mientras corre fn. */
const eventos = (fn) => {
  const llamadas = []
  globalThis.window = { gtag: (_, ...evento) => llamadas.push(evento) }
  fn()
  return llamadas
}
const vista = (question_id) => ["quiz_question_view", { question_id }]

test("quiz: cada pantalla y el comienzo se miden una sola vez, también al volver atrás o si React repite el efecto", () => {
  const q = recorridoQuiz()
  assert.deepEqual(
    eventos(() => {
      q.ver("rubro")
      q.ver("rubro")
      q.responder("blog")
      q.ver("tamano")
      q.responder("blog")
      q.ver("rubro")
      q.ver("tamano")
      q.ver("resultado")
      q.ver("nota")
      q.ver("resultado")
    }),
    [vista("rubro"), ["quiz_start", { origen: "blog" }], vista("tamano"), ["quiz_result_view", {}], vista("nota")],
  )
})

test("quiz: al recargar no se repite lo que el avance dice que ya pasó", () => {
  const q = recorridoQuiz()
  assert.deepEqual(
    eventos(() => {
      q.retomar(["rubro", "tamano"], "rol")
      q.ver("rol")
      q.responder("sitio")
      q.ver("uso_ia")
      q.ver("tamano")
    }),
    [vista("uso_ia")],
  )
})

test("quiz: al recargar antes de la primera respuesta, el comienzo todavía se mide", () => {
  const q = recorridoQuiz()
  assert.deepEqual(
    eventos(() => {
      q.retomar([], "tamano")
      q.ver("tamano")
      q.responder(null)
    }),
    [["quiz_start", {}]],
  )
})

test("ningún evento lleva una respuesta, el rubro ni el código", () => {
  const datos = { rubro: "salud", rubroTexto: "x", tamano: "hasta_50", uso_ia: 0, tarea: "x", nota: "x", codigo: "x9", c: "x9", nivel: "en_orden" }
  for (const evento of ["quiz_start", "quiz_question_view", "quiz_result_view", "plan_view", "generate_lead"]) {
    assert.deepEqual(eventos(() => medir(evento, datos)), [[evento, {}]])
  }
})

test("plan_view: sin ningún dato, y no se repite al recargar ni al volver", (t) => {
  let type = "navigate"
  t.mock.method(performance, "getEntriesByType", () => [{ type }])
  assert.deepEqual(eventos(medirPlan), [["plan_view", {}]])
  for (type of ["reload", "back_forward"]) assert.deepEqual(eventos(medirPlan), [])
  t.mock.method(performance, "getEntriesByType", () => [])
  assert.deepEqual(eventos(medirPlan), [["plan_view", {}]])
})

test("plan_view: la página del plan lo mide", () => {
  assert.match(readFileSync(new URL("../components/plan/plan.tsx", import.meta.url), "utf8"), /<VistaPlan \/>/)
})
