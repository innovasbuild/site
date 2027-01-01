// Reglas del quiz de diagnóstico: preguntas, nivel, avance guardado y link de entrada.
// Los ids son los de la plataforma (agents: lib/opportunity-reports/quiz.ts).
// Sin alias "@/" ni next/*, para que node --test lo cargue directo.

import type { FrenoPlan, NivelPlan } from "./plan-schema.ts"

export const QUIZ_VERSION = 1

export const RUBROS = [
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
] as const
export type Rubro = (typeof RUBROS)[number]

export const ORIGENES = ["sitio", "blog", "industria", "linkedin", "mail", "instagram"] as const
export type Origen = (typeof ORIGENES)[number]

export const PREGUNTAS = [
  "rubro",
  "tamano",
  "rol",
  "uso_ia",
  "criterio",
  "datos",
  "reglas",
  "tarea",
  "frecuencia",
  "freno",
  "plazo",
  "decide",
  "nota",
] as const
export type PreguntaId = (typeof PREGUNTAS)[number]

const PUNTOS = [0, 1, 2, 3] as const
type Puntos = (typeof PUNTOS)[number]
const FRENOS: readonly FrenoPlan[] = ["por_donde_empezar", "seguridad", "tiempo", "costo", "ya_probamos", "dudas_equipo"]

export const OPCIONES = {
  tamano: ["hasta_50", "50_a_200", "200_a_500", "mas_de_500"],
  rol: ["dueno_ceo", "gerencia_general", "direccion_area", "otro"],
  uso_ia: PUNTOS,
  criterio: PUNTOS,
  datos: PUNTOS,
  reglas: PUNTOS,
  frecuencia: ["diaria", "semanal", "mensual", "cuando_aparece"],
  freno: FRENOS,
  plazo: ["3_meses", "3_a_6_meses", "este_ano", "explorando"],
  decide: ["yo", "yo_con_socios", "directorio", "otra_persona"],
} as const satisfies Record<Exclude<PreguntaId, "rubro" | "tarea" | "nota">, readonly (string | number)[]>

type Opcion<K extends keyof typeof OPCIONES> = (typeof OPCIONES)[K][number]

export type Respuestas = Partial<{
  rubro: Rubro
  rubroTexto: string
  tamano: Opcion<"tamano">
  rol: Opcion<"rol">
  uso_ia: Puntos
  criterio: Puntos
  datos: Puntos
  reglas: Puntos
  tarea: string
  frecuencia: Opcion<"frecuencia">
  freno: FrenoPlan
  plazo: Opcion<"plazo">
  decide: Opcion<"decide">
  nota: string
}>

/** Las respuestas de un quiz terminado: solo los textos libres pueden faltar. */
export type RespuestasCompletas = Required<Omit<Respuestas, "rubroTexto" | "nota">> & Pick<Respuestas, "rubroTexto" | "nota">

const TAREA = /^[a-z0-9]+(-[a-z0-9]+)*$/
const CODIGO = /^[A-Za-z0-9_-]{1,64}$/
const CON_LINK = /:\/\/|www\.|[@<>]/i

// Caracteres Unicode, como cuenta la plataforma.
const largo = (v: string) => [...v].length

const esDe = <T>(lista: readonly T[], v: unknown): v is T => (lista as readonly unknown[]).includes(v)

const esRubroTexto = (v: unknown): v is string => {
  if (typeof v !== "string" || CON_LINK.test(v)) return false
  const n = largo(v.trim())
  return n >= 2 && n <= 80
}

function esValida(id: PreguntaId, v: unknown): boolean {
  if (id === "rubro") return esDe(RUBROS, v)
  if (id === "tarea") return typeof v === "string" && v.length <= 60 && TAREA.test(v)
  if (id === "nota") return typeof v === "string" && largo(v) <= 500
  return esDe<string | number>(OPCIONES[id], v)
}

/** Las respuestas con una más. Un valor que no es de la pregunta no cambia nada. */
export function responder(r: Respuestas, id: PreguntaId, valor: unknown): Respuestas {
  if (!esValida(id, valor)) return r
  const nuevas: Respuestas = { ...r, [id]: valor }
  if (id === "rubro" && valor !== r.rubro) {
    // La tarea y su frecuencia son del rubro anterior.
    delete nuevas.tarea
    delete nuevas.frecuencia
    if (valor !== "otro") delete nuevas.rubroTexto
  }
  return nuevas
}

/** Suma de las cuatro dimensiones, de 0 a 12, con los mismos cortes que la plataforma. */
export function nivelDe(r: Respuestas): { puntos: number; nivel: NivelPlan } | null {
  const { uso_ia, criterio, datos, reglas } = r
  if (uso_ia === undefined || criterio === undefined || datos === undefined || reglas === undefined) return null
  const puntos = uso_ia + criterio + datos + reglas
  const nivel = puntos <= 3 ? "por_empezar" : puntos <= 6 ? "uso_suelto" : puntos <= 9 ? "en_orden" : "listos_para_escalar"
  return { puntos, nivel }
}

/** Las preguntas que contestó la persona: el rubro que trajo el link no cuenta. */
export function respondidas(r: Respuestas, rubroDelLink: Rubro | null): PreguntaId[] {
  return PREGUNTAS.filter((id) => r[id] !== undefined && !(id === "rubro" && r.rubro === rubroDelLink))
}

/** La nota es opcional. "otro" cuenta como respondido recién con su texto. */
export function primeraSinResponder(r: Respuestas): PreguntaId | null {
  return (
    PREGUNTAS.find(
      (id) => id !== "nota" && (r[id] === undefined || (id === "rubro" && r.rubro === "otro" && !esRubroTexto(r.rubroTexto))),
    ) ?? null
  )
}

const CLAVES: readonly string[] = [...PREGUNTAS, "rubroTexto"]

export function guardar(r: Respuestas, pregunta: PreguntaId): string {
  const respuestas = Object.fromEntries(Object.entries(r).filter(([clave]) => CLAVES.includes(clave)))
  return JSON.stringify({ v: QUIZ_VERSION, respuestas, pregunta })
}

/**
 * El avance a guardar, o null si la persona todavía no contestó nada: el rubro que trajo un link no se guarda, para que
 * no le gane al del link siguiente.
 */
export function avanceParaGuardar(r: Respuestas, pregunta: PreguntaId, rubroDelLink: Rubro | null): string | null {
  return respondidas(r, rubroDelLink).length > 0 ? guardar(r, pregunta) : null
}

const esObjeto = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v)

/**
 * El avance guardado en el navegador, que puede traer cualquier cosa: null si no se entiende, sin tirar. Un texto libre
 * que ya no es válido se descarta, menos una nota demasiado larga. La pregunta nunca queda más adelante que la primera
 * sin responder.
 */
export function recuperar(
  texto: string | null,
  tareasDe: (rubro: Rubro) => readonly string[],
): { respuestas: Respuestas; pregunta: PreguntaId } | null {
  if (texto === null) return null
  let avance: unknown
  try {
    avance = JSON.parse(texto)
  } catch {
    return null
  }
  if (!esObjeto(avance) || avance.v !== QUIZ_VERSION || !esObjeto(avance.respuestas)) return null
  const guardadas = avance.respuestas
  const pregunta = avance.pregunta
  if (!esDe(PREGUNTAS, pregunta) || !Object.keys(guardadas).every((clave) => CLAVES.includes(clave))) return null

  let respuestas: Respuestas = {}
  // En el orden de PREGUNTAS: el rubro entra antes que la tarea, así no la borra.
  for (const id of PREGUNTAS) {
    const valor = guardadas[id]
    if (valor === undefined) continue
    if (esValida(id, valor)) respuestas = responder(respuestas, id, valor)
    else if (id !== "nota") return null
    // Una nota demasiado larga vuelve entera: la persona la acorta en su pregunta, que no la deja seguir así.
    else if (typeof valor === "string") respuestas.nota = valor
  }
  const { rubro, tarea } = respuestas
  if (tarea !== undefined && (rubro === undefined || !tareasDe(rubro).includes(tarea))) return null
  if (rubro === "otro" && esRubroTexto(guardadas.rubroTexto)) respuestas.rubroTexto = guardadas.rubroTexto

  const falta = primeraSinResponder(respuestas)
  const adelantada = falta !== null && PREGUNTAS.indexOf(pregunta) > PREGUNTAS.indexOf(falta)
  return { respuestas, pregunta: adelantada ? falta : pregunta }
}

/**
 * Las respuestas para el pedido, desde algo que mandó el navegador: null si falta una obligatoria o alguna no vale. Los
 * textos libres salen recortados, sin los vacíos, y rubroTexto solo con "otro".
 */
export function completas(r: unknown, tareasDe: (rubro: Rubro) => readonly string[]): RespuestasCompletas | null {
  if (!esObjeto(r)) return null
  let limpias: Respuestas = {}
  // En el orden de PREGUNTAS: el rubro entra antes que la tarea, así no la borra.
  for (const id of PREGUNTAS) {
    if (id === "nota" && r.nota === undefined) continue
    if (!esValida(id, r[id])) return null
    limpias = responder(limpias, id, r[id])
  }
  const { rubro, tarea, nota } = limpias as RespuestasCompletas
  if (!tareasDe(rubro).includes(tarea)) return null
  if (rubro === "otro") {
    if (!esRubroTexto(r.rubroTexto)) return null
    limpias.rubroTexto = r.rubroTexto.trim()
  }
  limpias.nota = nota?.trim()
  if (!limpias.nota) delete limpias.nota
  return limpias as RespuestasCompletas
}

export type Link = { origen: Origen | null; codigo: string | null }

/** El origen y el código de un link, con null en lo que no se conoce. */
export function limpiarLink(link: unknown): Link {
  const { origen, codigo } = esObjeto(link) ? link : {}
  return {
    origen: esDe(ORIGENES, origen) ? origen : null,
    codigo: typeof codigo === "string" && CODIGO.test(codigo) ? codigo : null,
  }
}

/** Lo que trae el link de entrada. Lo desconocido se ignora y un parámetro repetido vale la primera vez. */
export function leerLink(search: string): Link & { rubro: Rubro | null } {
  const params = new URLSearchParams(search)
  const rubro = params.get("rubro")
  return {
    rubro: esDe(RUBROS, rubro) ? rubro : null,
    ...limpiarLink({ origen: params.get("origen"), codigo: params.get("c") }),
  }
}
