import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { DIBUJOS, graficoSchema, numerosEnTexto, piezas, porcentaje, puntosDeCambio, separarDatos } from "../lib/grafico.ts"

const fixture = JSON.parse(readFileSync(new URL("./fixtures/plan-con-graficos.json", import.meta.url), "utf8"))
const barra = (valor) => ({ tipo: "barras", titulo: "T", items: [{ etiqueta: "A", valor }, { etiqueta: "B", valor: 50 }] })
const cambio = (antes, ahora) => ({ tipo: "cambio", titulo: "T", antes: { anio: 2025, valor: antes }, ahora: { anio: 2026, valor: ahora } })

test("porcentaje: coma en español, punto en inglés", () => {
  assert.equal(porcentaje(55.9, "es"), "55,9%")
  assert.equal(porcentaje(55.9, "en"), "55.9%")
  assert.equal(porcentaje(6, "es"), "6%")
})

const cuenta = (a, b) => ["lleno", "anillo", "vacio"].map((t) => puntosDeCambio(a, b).filter((x) => x === t).length)

test("puntosDeCambio: cien puntos, llenos hasta el valor menor y anillos hasta el mayor", () => {
  assert.deepEqual(cuenta(13, 44), [13, 31, 56])
  assert.deepEqual(cuenta(44, 13), [13, 31, 56]) // baja: llenos hasta el actual, anillos hasta el anterior
  assert.deepEqual(cuenta(20, 20), [20, 0, 80])
  assert.deepEqual(cuenta(0, 100), [0, 100, 0])
  assert.equal(puntosDeCambio(13, 44).length, 100)
  assert.deepEqual(puntosDeCambio(1, 2).slice(0, 3), ["lleno", "anillo", "vacio"])
})

test("puntosDeCambio: redondea al entero más cercano", () => {
  assert.deepEqual(cuenta(12.6, 44.4), [13, 31, 56])
})

test("numerosEnTexto: cada valor tiene que estar como porcentaje entero", () => {
  assert.equal(numerosEnTexto(barra(6), "El 36% y el 50%", "es"), false)
  assert.equal(numerosEnTexto(barra(6), "El 6,8% y el 50%", "es"), false)
  assert.equal(numerosEnTexto(barra(8), "El 6,8% y el 50%", "es"), false)
  assert.equal(numerosEnTexto(barra(6), "El 6% y el 50%.", "es"), true)
  assert.equal(numerosEnTexto(barra(6), "El 6% solo", "es"), false)
})

test("numerosEnTexto: el decimal va en el formato del idioma", () => {
  assert.equal(numerosEnTexto(barra(55.9), "El 55,9% y el 50%", "es"), true)
  assert.equal(numerosEnTexto(barra(55.9), "El 55.9% y el 50%", "es"), false)
  assert.equal(numerosEnTexto(barra(55.9), "55.9% and 50%", "en"), true)
})

test("numerosEnTexto: cambio pide los dos valores", () => {
  assert.equal(numerosEnTexto(cambio(13, 44), "El 44%, antes 13%", "es"), true)
  assert.equal(numerosEnTexto(cambio(13, 44), "El 44%", "es"), false)
})

test("numerosEnTexto: proporcion no exige cifras", () => {
  assert.equal(numerosEnTexto({ tipo: "proporcion", titulo: "T", figura: "escudo", cuenta: 6, de: 10 }, "Seis de cada diez", "es"), true)
})

test("numerosEnTexto: los gráficos del fixture coinciden con su texto", () => {
  for (const d of fixture.industria.adopcion.filter((d) => d.grafico)) assert.equal(numerosEnTexto(d.grafico, d.texto, "es"), true, d.grafico.titulo)
})

test("separarDatos conserva todos y su orden", () => {
  const [a, b, , d] = fixture.industria.adopcion
  const otro = { ...d, texto: "otro" }
  assert.deepEqual(separarDatos([d, a, otro, b]), { conGrafico: [a, b], sinGrafico: [d, otro] })
  assert.deepEqual(separarDatos([]), { conGrafico: [], sinGrafico: [] })
})

const conDibujo = (dibujo, ...valores) => ({ tipo: "barras", titulo: "T", dibujo, items: valores.map((valor) => ({ etiqueta: "A", valor })) })
const vale = (g) => graficoSchema.safeParse(g).success

test("piezas: una por punto, en el orden de los ítems", () => {
  const r = piezas([56.6, 29.4, 9.8, 4.2])
  assert.deepEqual([0, 1, 2, 3].map((k) => r.filter((x) => x === k).length), [57, 29, 10, 4])
  assert.deepEqual(r, r.toSorted((a, b) => a - b))
})

test("dibujo: los de un objeto por ítem no piden que sumen 100", () => {
  for (const d of DIBUJOS.filter((d) => d !== "carga" && d !== "muro")) assert.equal(vale(conDibujo(d, 16.6, 17.5)), true, d)
  assert.equal(vale(conDibujo("barco", 16.6, 17.5)), false)
})

test("dibujo: carga y muro piden hasta cuatro partes que sumen 100", () => {
  for (const d of ["carga", "muro"]) {
    assert.equal(vale(conDibujo(d, 56.6, 29.4, 9.8, 4.2)), true)
    assert.equal(vale(conDibujo(d, 25, 24, 22, 19)), false)
    assert.equal(vale(conDibujo(d, 33.5, 33.5, 33)), false) // redondeadas dan 101 piezas
    assert.equal(vale(conDibujo(d, 20, 20, 20, 20, 20)), false)
  }
})
