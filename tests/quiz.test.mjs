import { test } from "node:test"
import assert from "node:assert/strict"
import {
  avanceParaGuardar,
  QUIZ_VERSION,
  RUBROS,
  ORIGENES,
  PREGUNTAS,
  OPCIONES,
  responder,
  nivelDe,
  primeraSinResponder,
  guardar,
  recuperar,
  leerLink,
  respondidas,
} from "../lib/quiz.ts"

const TAREAS = { salud: ["turnos", "autorizaciones"], seguros: ["siniestros"] }
const tareasDe = (rubro) => TAREAS[rubro] ?? ["responder-consultas"]

const COMPLETO = {
  rubro: "salud",
  tamano: "50_a_200",
  rol: "dueno_ceo",
  uso_ia: 1,
  criterio: 0,
  datos: 2,
  reglas: 3,
  tarea: "turnos",
  frecuencia: "diaria",
  freno: "tiempo",
  plazo: "3_meses",
  decide: "yo",
}

/** Un avance guardado a mano, para probar lo que puede venir roto del navegador. */
const texto = (respuestas, pregunta = "rubro", v = QUIZ_VERSION) => JSON.stringify({ v, respuestas, pregunta })

test("constantes: los ids de la plataforma, en orden", () => {
  assert.equal(QUIZ_VERSION, 1)
  assert.deepEqual(RUBROS, [
    "servicios-profesionales",
    "salud",
    "industria-manufacturera",
    "distribucion-mayorista",
    "retail-alimenticio",
    "seguros",
    "agroindustria-granos",
    "credito-fintech",
    "logistica",
    "construccion",
    "otro",
  ])
  assert.deepEqual(ORIGENES, ["sitio", "blog", "industria", "linkedin", "mail", "instagram"])
  assert.deepEqual(PREGUNTAS, [
    "rubro", "tamano", "rol", "uso_ia", "criterio", "datos", "reglas",
    "tarea", "frecuencia", "freno", "plazo", "decide", "nota",
  ])
  assert.deepEqual(OPCIONES, {
    tamano: ["hasta_50", "50_a_200", "200_a_500", "mas_de_500"],
    rol: ["dueno_ceo", "gerencia_general", "direccion_area", "otro"],
    uso_ia: [0, 1, 2, 3],
    criterio: [0, 1, 2, 3],
    datos: [0, 1, 2, 3],
    reglas: [0, 1, 2, 3],
    frecuencia: ["diaria", "semanal", "mensual", "cuando_aparece"],
    freno: ["por_donde_empezar", "seguridad", "tiempo", "costo", "ya_probamos", "dudas_equipo"],
    plazo: ["3_meses", "3_a_6_meses", "este_ano", "explorando"],
    decide: ["yo", "yo_con_socios", "directorio", "otra_persona"],
  })
})

test("nivelDe: los ocho límites", () => {
  const limites = [
    [[0, 0, 0, 0], 0, "por_empezar"],
    [[3, 0, 0, 0], 3, "por_empezar"],
    [[3, 1, 0, 0], 4, "uso_suelto"],
    [[3, 3, 0, 0], 6, "uso_suelto"],
    [[3, 3, 1, 0], 7, "en_orden"],
    [[3, 3, 3, 0], 9, "en_orden"],
    [[3, 3, 3, 1], 10, "listos_para_escalar"],
    [[3, 3, 3, 3], 12, "listos_para_escalar"],
  ]
  for (const [[uso_ia, criterio, datos, reglas], puntos, nivel] of limites) {
    assert.deepEqual(nivelDe({ uso_ia, criterio, datos, reglas }), { puntos, nivel })
  }
})

test("nivelDe: las 256 combinaciones dan un nivel", () => {
  const p = [0, 1, 2, 3]
  let total = 0
  for (const uso_ia of p)
    for (const criterio of p)
      for (const datos of p)
        for (const reglas of p) {
          const r = nivelDe({ uso_ia, criterio, datos, reglas })
          assert.equal(r.puntos, uso_ia + criterio + datos + reglas)
          assert.ok(["por_empezar", "uso_suelto", "en_orden", "listos_para_escalar"].includes(r.nivel))
          total++
        }
  assert.equal(total, 256)
})

test("nivelDe: null si falta una dimensión", () => {
  for (const falta of ["uso_ia", "criterio", "datos", "reglas"]) {
    const r = { ...COMPLETO }
    delete r[falta]
    assert.equal(nivelDe(r), null, falta)
  }
})

test("responder: guarda la opción sin tocar el original", () => {
  const antes = { rubro: "salud" }
  assert.deepEqual(responder(antes, "tamano", "hasta_50"), { rubro: "salud", tamano: "hasta_50" })
  assert.deepEqual(antes, { rubro: "salud" })
})

test("responder: un valor que no es de la pregunta no cambia nada", () => {
  const r = { rubro: "salud" }
  for (const [id, valor] of [
    ["rubro", "mineria"],
    ["tamano", "enorme"],
    ["uso_ia", "1"],
    ["uso_ia", 4],
    ["tarea", "Con Espacios"],
    ["tarea", "a".repeat(61)],
    ["nota", 5],
    ["nota", "a".repeat(501)],
    ["freno", undefined],
  ]) {
    assert.equal(responder(r, id, valor), r, `${id}: ${valor}`)
  }
})

test("responder: cambiar de rubro borra tarea y frecuencia, y nada más", () => {
  const esperado = { ...COMPLETO, rubro: "seguros" }
  delete esperado.tarea
  delete esperado.frecuencia
  assert.deepEqual(responder(COMPLETO, "rubro", "seguros"), esperado)
})

test("responder: el mismo rubro no borra nada", () => {
  assert.deepEqual(responder(COMPLETO, "rubro", "salud"), COMPLETO)
})

test("responder: rubroTexto se borra solo al dejar de ser otro", () => {
  const r = { rubro: "otro", rubroTexto: "Minería" }
  assert.deepEqual(responder(r, "rubro", "otro"), r)
  assert.deepEqual(responder(r, "rubro", "salud"), { rubro: "salud" })
  assert.deepEqual(responder({ rubro: "salud", rubroTexto: "Minería" }, "rubro", "otro"), {
    rubro: "otro",
    rubroTexto: "Minería",
  })
})

test("primeraSinResponder: recorre en orden y no pide la nota", () => {
  assert.equal(primeraSinResponder({}), "rubro")
  assert.equal(primeraSinResponder({ rubro: "salud" }), "tamano")
  assert.equal(primeraSinResponder({ ...COMPLETO, uso_ia: undefined }), "uso_ia")
  assert.equal(primeraSinResponder({ ...COMPLETO, criterio: 0 }), null)
  assert.equal(primeraSinResponder(COMPLETO), null)
})

test("primeraSinResponder: otro sin un texto válido es rubro sin responder", () => {
  for (const rubroTexto of [undefined, "", " a ", "a".repeat(81), "http://x", "WWW.x.com", "a@b", "<b>", "a>b"]) {
    assert.equal(primeraSinResponder({ rubro: "otro", rubroTexto }), "rubro", String(rubroTexto))
  }
  for (const rubroTexto of ["TI", "  Minería  ", "a".repeat(80)]) {
    assert.equal(primeraSinResponder({ rubro: "otro", rubroTexto }), "tamano", rubroTexto)
  }
})

test("guardar y recuperar: ida y vuelta, completo e incompleto", () => {
  for (const [respuestas, pregunta] of [
    [{}, "rubro"],
    [{ rubro: "salud", tamano: "hasta_50" }, "rol"],
    [{ ...COMPLETO, nota: "Algo más" }, "nota"],
    [COMPLETO, "tamano"],
    [{ rubro: "otro", rubroTexto: "Minería", tarea: "responder-consultas" }, "tamano"],
  ]) {
    assert.deepEqual(recuperar(guardar(respuestas, pregunta), tareasDe), { respuestas, pregunta })
  }
})

test("guardar: solo claves de Respuestas", () => {
  const { respuestas } = JSON.parse(guardar({ ...COMPLETO, email: "a@b.com", nombre: "Ana" }, "nota"))
  assert.deepEqual(respuestas, COMPLETO)
})

test("recuperar: una pregunta adelantada vuelve a la primera sin responder", () => {
  assert.equal(recuperar(texto({ rubro: "salud" }, "decide"), tareasDe).pregunta, "tamano")
  assert.equal(recuperar(texto({}, "nota"), tareasDe).pregunta, "rubro")
  assert.equal(recuperar(texto({ rubro: "otro", tamano: "hasta_50" }, "rol"), tareasDe).pregunta, "rubro")
})

test("recuperar: un texto libre inválido se descarta", () => {
  assert.deepEqual(recuperar(texto({ rubro: "otro", rubroTexto: "www.x.com" }, "tamano"), tareasDe), {
    respuestas: { rubro: "otro" },
    pregunta: "rubro",
  })
  assert.deepEqual(recuperar(texto({ rubro: "salud", rubroTexto: "Minería" }), tareasDe).respuestas, { rubro: "salud" })
  assert.deepEqual(recuperar(texto({ rubroTexto: 3, nota: 5 }), tareasDe).respuestas, {})
})

test("recuperar: una nota demasiado larga vuelve entera, para que la persona la acorte", () => {
  const nota = "a".repeat(501)
  assert.deepEqual(recuperar(texto({ ...COMPLETO, nota }, "nota"), tareasDe), { respuestas: { ...COMPLETO, nota }, pregunta: "nota" })
})

test("recuperar: null con lo que no se entiende, sin tirar", () => {
  const malos = [
    null,
    "",
    "{",
    "__proto__",
    "null",
    "3",
    '"hola"',
    "[]",
    "{}",
    texto({}, "rubro", 0),
    texto(null),
    texto([]),
    texto("rubro"),
    texto({}, "otra"),
    texto({}, "__proto__"),
    texto({ email: "a@b.com" }),
    '{"v":1,"respuestas":{"__proto__":{"rubro":"salud"}},"pregunta":"rubro"}',
    texto({ rubro: "__proto__" }),
    texto({ rubro: ["salud"] }),
    texto({ rubro: "salud", uso_ia: "1" }),
    texto({ rubro: "salud", tarea: "siniestros" }),
    texto({ tarea: "turnos" }),
  ]
  for (const malo of malos) assert.equal(recuperar(malo, tareasDe), null, String(malo))
})

test("leerLink: valores conocidos", () => {
  assert.deepEqual(leerLink("?rubro=salud&origen=linkedin&c=Ab_1-x"), {
    rubro: "salud",
    origen: "linkedin",
    codigo: "Ab_1-x",
  })
})

test("leerLink: lo desconocido o roto da null", () => {
  const nada = { rubro: null, origen: null, codigo: null }
  for (const search of ["", "?", "?rubro=mineria&origen=tiktok", "?rubro=%E0%A4%A&c=a%20b", `?c=${"a".repeat(65)}`, "?c=", "%"]) {
    assert.deepEqual(leerLink(search), nada, search)
  }
})

test("leerLink: con un parámetro repetido usa el primero", () => {
  assert.equal(leerLink("?rubro=salud&rubro=seguros").rubro, "salud")
  assert.equal(leerLink("?origen=tiktok&origen=mail").origen, null)
})

test("respondidas: lo que contestó la persona, sin el rubro que trajo el link", () => {
  assert.deepEqual(respondidas({}, null), [])
  assert.deepEqual(respondidas({ rubro: "salud" }, null), ["rubro"])
  assert.deepEqual(respondidas({ rubro: "salud" }, "salud"), [])
  assert.deepEqual(respondidas({ rubro: "seguros" }, "salud"), ["rubro"])
  assert.deepEqual(respondidas({ rubro: "salud", tamano: "hasta_50", uso_ia: 0 }, "salud"), ["tamano", "uso_ia"])
})

test("avanceParaGuardar: sin una respuesta de la persona no hay avance, y el link siguiente manda", () => {
  assert.equal(avanceParaGuardar({}, "rubro", null), null)
  assert.equal(avanceParaGuardar({ rubro: "salud" }, "tamano", "salud"), null)
})

test("avanceParaGuardar: con una respuesta se guarda y se recupera igual, también el rubro que trajo el link", () => {
  for (const [respuestas, pregunta, delLink] of [
    [{ rubro: "salud" }, "tamano", null],
    [{ rubro: "seguros" }, "tamano", "salud"],
    [{ rubro: "salud", tamano: "hasta_50" }, "rol", "salud"],
  ]) {
    assert.deepEqual(recuperar(avanceParaGuardar(respuestas, pregunta, delLink), tareasDe), { respuestas, pregunta })
  }
})
