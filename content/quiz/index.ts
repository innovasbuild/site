// Con extensiones .ts y sin alias "@/": así los tests cargan el contenido directo con node.
import type { Locale } from "../../lib/i18n.ts"
import { OPCIONES, RUBROS, type PreguntaId, type Rubro } from "../../lib/quiz.ts"
import type { ContenidoQuiz, FichaQuiz } from "./types.ts"
import * as es from "./es.ts"
import * as en from "./en.ts"

export type { FichaQuiz, OportunidadQuiz } from "./types.ts"

export const quiz: Record<Locale, ContenidoQuiz> = { es, en }

/** La ficha de la industria, o la genérica si todavía no tiene una propia. */
export function fichaDe(rubro: Rubro, locale: Locale): FichaQuiz {
  return quiz[locale].fichas[rubro] ?? quiz[locale].fichas.generico
}

export type Opcion = { valor: string | number; texto: string }

/** Las opciones de una pregunta, en el orden de las reglas. Las de `tarea` dependen del rubro. */
export function opcionesDe(id: Exclude<PreguntaId, "nota">, rubro: Rubro, locale: Locale): Opcion[] {
  if (id === "tarea") return fichaDe(rubro, locale).oportunidades.map((o) => ({ valor: o.id, texto: o.tarea }))
  const valores: readonly (string | number)[] = id === "rubro" ? RUBROS : OPCIONES[id]
  const textos = quiz[locale].preguntas[id].opciones as Record<string | number, string>
  return valores.map((valor) => ({ valor, texto: textos[valor] }))
}
