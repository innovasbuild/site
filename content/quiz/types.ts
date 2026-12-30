import type { OPCIONES, PreguntaId, Rubro } from "../../lib/quiz.ts"
import type { DimensionPlan } from "../../lib/plan-schema.ts"

export type OportunidadQuiz = { id: string; tarea: string; resumen: string }
/** La ficha de una industria: de 4 a 6 oportunidades, una por cada opción de la pregunta `tarea`. */
export type FichaQuiz = { linea: string; oportunidades: OportunidadQuiz[] }

/** acento: la palabra o frase del título que va en itálica. */
type Titulo = { titulo: string; acento: string }
type Pregunta = Titulo & { ayuda?: string }
type ConOpciones<T extends string> = Pregunta & { opciones: Record<T, string> }

export type ContenidoQuiz = {
  oferta: Titulo & { eyebrow: string; bajada: string; llevas: string; items: string[]; regalo: string }
  /** Botones, avance y lo que lee el lector de pantalla. */
  recorrido: { volver: string; seguir: string; verResultado: string; avance: (n: number, total: number) => string }
  preguntas: {
    rubro: ConOpciones<Rubro> & { otra: { etiqueta: string; ayuda: string; error: string } }
    tarea: Pregunta
    nota: Pregunta & { ayuda: string; ayudaSalud: string }
  } & {
    [K in Exclude<PreguntaId, "rubro" | "tarea" | "nota" | DimensionPlan>]: ConOpciones<(typeof OPCIONES)[K][number]>
  } & {
    /** Las respuestas de content/plan, de 0 a 3. */
    [K in DimensionPlan]: Pregunta & { opciones: readonly string[] }
  }
  resultado: { eyebrow: string; segun: string; respuestas: string; industria: string; sinFicha: string }
  contacto: Titulo & {
    bajada: string
    regalo: string
    campos: {
      nombre: string
      email: string
      emailAyuda: string
      empresa: string
      web: string
      webEjemplo: string
      enviar: string
      enviando: string
    }
    privacidad: { texto: string; link: string; href: string }
  }
  errores: Record<
    | "nombreRequerido"
    | "nombreLargo"
    | "nombreSinLinks"
    | "emailInvalido"
    | "emailUnico"
    | "emailLargo"
    | "emailGratuito"
    | "emailOtroDominio"
    | "empresaRequerida"
    | "empresaLarga"
    | "empresaSinLinks"
    | "webRequerida"
    | "webHttp"
    | "webInvalida"
    | "webLarga"
    | "opcionRequerida"
    | "notaLarga"
    | "revisar"
    | "generico",
    string
  >
  exito: (email: string) => string
  sinJs: { texto: string; link: string; href: string }
  fichas: Partial<Record<Rubro, FichaQuiz>> & { generico: FichaQuiz }
}
