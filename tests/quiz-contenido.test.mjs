import { test } from "node:test"
import assert from "node:assert/strict"
import { ayudaDe, fichaDe, opcionesDe, quiz } from "../content/quiz/index.ts"
import { plan } from "../content/plan/index.ts"
import { OPCIONES, PREGUNTAS, RUBROS, nivelDe, responder } from "../lib/quiz.ts"

const IDIOMAS = ["es", "en"]
const DIMENSIONES = ["uso_ia", "criterio", "datos", "reglas"]
const CON_OPCIONES = PREGUNTAS.filter((id) => id !== "nota")
const EMAIL = "ana@empresa.com"

/** Todos los textos, también los que arma una función. */
function* textos(valor) {
  if (typeof valor === "string") yield valor
  else if (typeof valor === "function") yield* textos(valor(3, 13))
  else if (valor && typeof valor === "object") for (const v of Object.values(valor)) yield* textos(v)
}

/** Las claves de un objeto en todos sus niveles. */
const forma = (v) => (v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, forma(v[k])])) : typeof v)

test("content/quiz: los dos idiomas tienen las mismas claves y los mismos ids", () => {
  assert.deepEqual(forma(quiz.en), forma(quiz.es))
  assert.deepEqual(Object.keys(quiz.es.preguntas), [...PREGUNTAS])
  assert.deepEqual(Object.keys(quiz.es.fichas).sort(), ["agroindustria-granos", "construccion", "credito-fintech", "distribucion-mayorista", "generico", "industria-manufacturera", "logistica", "salud", "seguros", "servicios-profesionales"])
  for (const ficha of Object.keys(quiz.es.fichas)) {
    const ids = (idioma) => quiz[idioma].fichas[ficha].oportunidades.map((o) => o.id)
    assert.deepEqual(ids("en"), ids("es"), ficha)
  }
})

for (const idioma of IDIOMAS) {
  const c = quiz[idioma]

  test(`content/quiz ${idioma}: cada opción de las reglas tiene su texto, sin repetidos`, () => {
    for (const rubro of RUBROS) {
      for (const id of CON_OPCIONES) {
        const opciones = opcionesDe(id, rubro, idioma)
        const ids = id === "rubro" ? RUBROS : id === "tarea" ? fichaDe(rubro, idioma).oportunidades.map((o) => o.id) : OPCIONES[id]
        assert.deepEqual(opciones.map((o) => o.valor), [...ids], id)
        assert.ok(opciones.every((o) => o.texto?.trim()), id)
        assert.equal(new Set(opciones.map((o) => o.texto)).size, opciones.length, id)
      }
    }
  })

  test(`content/quiz ${idioma}: las opciones de las cuatro dimensiones son las frases del plan`, () => {
    for (const id of DIMENSIONES) {
      assert.deepEqual(opcionesDe(id, "otro", idioma).map((o) => o.texto), [...plan[idioma].empresa.dimensiones[id].respuestas])
    }
  })

  test(`content/quiz ${idioma}: cada ficha tiene de 4 a 6 oportunidades, y un rubro sin ficha usa la genérica`, () => {
    for (const [nombre, f] of Object.entries(c.fichas)) {
      assert.ok(f.oportunidades.length >= 4 && f.oportunidades.length <= 6, nombre)
      assert.equal(new Set(f.oportunidades.map((o) => o.id)).size, f.oportunidades.length, nombre)
    }
    for (const rubro of RUBROS) assert.equal(fichaDe(rubro, idioma), c.fichas[rubro] ?? c.fichas.generico)
  })

  test(`content/quiz ${idioma}: toda combinación de rubro, tarea y puntaje da un nivel y una oportunidad con texto`, () => {
    let combinaciones = 0
    for (const rubro of RUBROS) {
      for (const { valor: tarea } of opcionesDe("tarea", rubro, idioma)) {
        const base = responder(responder({}, "rubro", rubro), "tarea", tarea)
        assert.equal(base.tarea, tarea)
        const oportunidad = fichaDe(rubro, idioma).oportunidades.find((o) => o.id === base.tarea)
        assert.ok(oportunidad.tarea.trim() && oportunidad.resumen.trim() && fichaDe(rubro, idioma).linea.trim())
        for (let n = 0; n < 256; n++) {
          const r = DIMENSIONES.reduce((acc, id, i) => responder(acc, id, (n >> (2 * i)) & 3), base)
          const nivel = plan[idioma].niveles[nivelDe(r).nivel]
          assert.ok(nivel.nombre.trim() && nivel.texto.trim())
          combinaciones++
        }
      }
    }
    assert.equal(combinaciones, RUBROS.length * 6 * 256)
  })

  test(`content/quiz ${idioma}: el resultado no compara ni pone nota`, () => {
    for (const t of textos([c.resultado, c.fichas, plan[idioma].niveles])) assert.doesNotMatch(t, /promedio|average|%|peor que|worse than/i)
  })

  test(`content/quiz ${idioma}: sin guion largo, emojis, precios ni textos vacíos`, () => {
    for (const t of textos(c)) {
      assert.ok(t.trim(), "texto vacío")
      assert.doesNotMatch(t, /[—–]|\p{Extended_Pictographic}|USD|\$/u)
    }
  })

  test(`content/quiz ${idioma}: el acento de cada título está en el título`, () => {
    for (const { titulo, acento } of [c.oferta, c.contacto, ...Object.values(c.preguntas)]) {
      assert.ok(titulo.includes(acento) && acento !== titulo, titulo)
    }
  })

  test(`content/quiz ${idioma}: la oferta, el contacto y los errores hablan del plan, no del informe`, () => {
    for (const t of textos([c.errores, c.contacto, c.exito, c.oferta])) assert.doesNotMatch(t, /informe|report/i)
  })

  test(`content/quiz ${idioma}: el éxito dice a qué email se mandó`, () => assert.ok(c.exito(EMAIL).includes(EMAIL)))
}

test("content/quiz: la nota pide no poner datos personales y, en salud, tampoco de pacientes", () => {
  assert.match(quiz.es.preguntas.nota.ayuda, /datos personales/)
  assert.match(quiz.en.preguntas.nota.ayuda, /personal (data|details|information)/)
  assert.match(quiz.es.preguntas.nota.ayudaSalud, /No incluyas datos de pacientes/)
  assert.match(quiz.en.preguntas.nota.ayudaSalud, /patient/)
  for (const idioma of IDIOMAS) assert.doesNotMatch(quiz[idioma].preguntas.nota.ayuda, /pacientes|patient/)
})

test("content/quiz: la frase de pacientes sale solo en la nota de salud", () => {
  for (const idioma of IDIOMAS) {
    const { ayudaSalud } = quiz[idioma].preguntas.nota
    for (const rubro of [...RUBROS, undefined]) {
      for (const id of PREGUNTAS) {
        const sale = ayudaDe(id, rubro, idioma)?.includes(ayudaSalud) ?? false
        assert.equal(sale, rubro === "salud" && id === "nota", `${idioma} ${rubro} ${id}`)
      }
      assert.ok(ayudaDe("nota", rubro, idioma).startsWith(quiz[idioma].preguntas.nota.ayuda))
    }
  }
})

test("content/quiz: la oferta y el contacto dicen que el plan es gratis y es suyo", () => {
  for (const t of [quiz.es.oferta.regalo, quiz.es.contacto.regalo]) assert.match(t, /gratis.*tuyo.*INNOV\.AS/)
  for (const t of [quiz.en.oferta.regalo, quiz.en.contacto.regalo]) assert.match(t, /free.*yours.*INNOV\.AS/)
})

