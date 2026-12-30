import { test } from "node:test"
import assert from "node:assert/strict"
import { RUBRO_DE_INDUSTRIA, RUBRO_DE_VERTICAL, enlaceQuiz } from "../lib/enlace-quiz.ts"
import { VERTICALS } from "../lib/blog-schema.ts"
import { INDUSTRIAS, locales } from "../lib/i18n.ts"
import { ORIGENES, RUBROS, leerLink } from "../lib/quiz.ts"

test("enlaceQuiz: la dirección de cada idioma, con el rubro y el origen", () => {
  assert.equal(enlaceQuiz("en", { origen: "industria", rubro: "salud" }), "/en/opportunity-report?rubro=salud&origen=industria")
  assert.equal(enlaceQuiz("es", { origen: "blog", rubro: "seguros" }), "/informe?rubro=seguros&origen=blog")
  assert.equal(enlaceQuiz("es", { origen: "sitio" }), "/informe?origen=sitio")
})

test("enlaceQuiz: leerLink lee lo mismo que se escribió", () => {
  for (const locale of locales)
    for (const origen of ORIGENES)
      for (const rubro of [undefined, ...RUBROS]) {
        const { search } = new URL(enlaceQuiz(locale, { origen, rubro }), "https://innov.as")
        assert.deepEqual(leerLink(search), { origen, rubro: rubro ?? null, codigo: null })
      }
})

test("cada industria tiene un rubro del quiz", () => {
  assert.deepEqual(Object.keys(RUBRO_DE_INDUSTRIA), INDUSTRIAS.map((i) => i.es))
  for (const rubro of Object.values(RUBRO_DE_INDUSTRIA)) assert.ok(RUBROS.includes(rubro), rubro)
})

test("cada vertical del blog tiene un rubro del quiz, menos transversal", () => {
  assert.deepEqual(Object.keys(RUBRO_DE_VERTICAL), [...VERTICALS])
  for (const [vertical, rubro] of Object.entries(RUBRO_DE_VERTICAL)) {
    if (vertical === "transversal") assert.equal(rubro, undefined)
    else assert.ok(RUBROS.includes(rubro), vertical)
  }
})
