import { test } from "node:test"
import assert from "node:assert/strict"
import { plan } from "../content/plan/index.ts"

const NIVELES = ["en_orden", "listos_para_escalar", "por_empezar", "uso_suelto"]
const DIMENSIONES = ["criterio", "datos", "reglas", "uso_ia"]
const FRENOS = ["costo", "dudas_equipo", "por_donde_empezar", "seguridad", "tiempo", "ya_probamos"]
const PRECIO = { es: "USD 1.500", en: "USD 1,500" }

function* textos(valor) {
  if (typeof valor === "string") yield valor
  else if (valor && typeof valor === "object") for (const v of Object.values(valor)) yield* textos(v)
}

for (const idioma of ["es", "en"]) {
  const c = plan[idioma]

  test(`content/plan ${idioma}: 4 niveles, 4 respuestas por dimensión y 6 frenos`, () => {
    assert.deepEqual(Object.keys(c.niveles).sort(), NIVELES)
    assert.deepEqual(Object.keys(c.empresa.dimensiones).sort(), DIMENSIONES)
    for (const d of Object.values(c.empresa.dimensiones)) assert.equal(new Set(d.respuestas).size, 4)
    assert.deepEqual(Object.keys(c.cierre.frenos).sort(), FRENOS)
  })

  test(`content/plan ${idioma}: el único precio es ${PRECIO[idioma]}`, () => {
    const precios = [...textos(c)].flatMap((t) => t.match(/(?:USD|US\$|\$|€)\s*\d[\d.,]*|\d+[.,]\d{3}/g) ?? [])
    assert.deepEqual(precios, [PRECIO[idioma]])
  })

  test(`content/plan ${idioma}: sin guion largo, emojis, signos de apertura ni textos vacíos`, () => {
    for (const t of textos(c)) {
      assert.ok(t.trim(), "texto vacío")
      assert.doesNotMatch(t, /[—–¡¿]|\p{Extended_Pictographic}/u)
    }
  })
}

test("content/plan: la portada y el cierre nombran las dos fuentes del plan", () => {
  for (const t of [plan.es.portada.bajada, plan.es.cierre.intro]) assert.match(t, /tus respuestas y .*información pública/)
  for (const t of [plan.en.portada.bajada, plan.en.cierre.intro]) assert.match(t, /your answers and public information/)
})

test("content/plan en: el criterio se llama criteria en toda la página", () => {
  for (const t of textos(plan.en)) assert.doesNotMatch(t, /judg/i)
  assert.match(plan.en.empresa.dimensiones.criterio.nombre, /criteria/i)
})

test("content/plan: el nivel no se compara con la industria", () => {
  for (const c of Object.values(plan)) for (const t of textos(c.niveles)) assert.doesNotMatch(t, /industria|promedio|industry|average/i)
})
