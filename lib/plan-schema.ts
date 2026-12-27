// Contrato 2: el plan que sale del quiz, en zod 3. Réplica del contrato de la plataforma
// (agents: lib/account-pages/plan-contract.ts); acepta y rechaza lo mismo.
// Sin alias "@/" ni next/*, para que node --test lo cargue directo.
import { z } from "zod"

export const PLAN_CONTRACT_VERSION = 2

// Los largos cuentan caracteres Unicode, como zod 4 en la plataforma. El max() de zod 3 cuenta unidades UTF-16.
const hasta = (max: number) => z.string().refine((v) => [...v].length <= max, `más de ${max} caracteres`)

const text = hasta(600).refine((v) => v.length > 0, "vacío")
const puntos = z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
const minusculasConGuiones = /^[a-z0-9]+(-[a-z0-9]+)*$/

const hasForbiddenChar = (v: string) => [...v].some((c) => c <= " " || c === "\x7f" || c === "\\")

const httpsUrl = text.refine(
  (v) => v.startsWith("https://") && !hasForbiddenChar(v) && !/\s/.test(v) && URL.canParse(v),
  "url inválida: solo https://",
)

export const planSchema = z.strictObject({
  tipo: z.literal("plan"),
  slug: hasta(80).refine((v) => minusculasConGuiones.test(v), "slug inválido"),
  idioma: z.enum(["es", "en"]),
  cuenta: text,
  portada: z.strictObject({
    /** null: no sabemos qué hace la empresa. */
    queHace: text.nullable(),
    nivel: z.enum(["por_empezar", "uso_suelto", "en_orden", "listos_para_escalar"]),
    puntos: z.number().int().min(0).max(12),
  }),
  industria: z.strictObject({
    /** null: el plan salió con la ficha genérica. */
    nombre: text.nullable(),
    evidencia: z.enum(["hipotesis", "confirmada"]),
    adopcion: z
      .array(z.strictObject({ texto: text, fuente: text, url: httpsUrl, anio: z.number().int().safe(), region: text }))
      .min(2)
      .max(4),
    frenos: z.array(text).min(2).max(3),
  }),
  empresa: z.strictObject({ uso_ia: puntos, criterio: puntos, datos: puntos, reglas: puntos }),
  oportunidades: z
    .array(
      z.strictObject({
        id: hasta(60).refine((v) => minusculasConGuiones.test(v), "id inválido"),
        tarea: text,
        beneficio: text,
        porque: text,
        cambia: text,
      }),
    )
    .length(3),
  primera: z.strictObject({
    hoy: text,
    conCentral: text,
    criterio: text,
    pasos: z.array(text).min(3).max(6),
    aprueba: text,
    datos: z.array(text).min(1).max(5),
  }),
  meses: z.array(z.strictObject({ hace: text, queda: text })).length(3),
  semana: z.array(text).length(3),
  cierre: z.strictObject({
    freno: z.enum(["por_donde_empezar", "seguridad", "tiempo", "costo", "ya_probamos", "dudas_equipo"]),
    reunion: httpsUrl,
  }),
})

export type PlanCuenta = z.infer<typeof planSchema>
export type NivelPlan = PlanCuenta["portada"]["nivel"]
export type DimensionPlan = keyof PlanCuenta["empresa"]
export type FrenoPlan = PlanCuenta["cierre"]["freno"]

/**
 * Las oportunidades sin los textos que la página ya muestra en otro lado. En un plan armado sin IA, `cambia` repite
 * `beneficio`, y el `porque` de la primera repite `primera.hoy`: esos quedan en null.
 */
export function oportunidadesSinRepetir(p: PlanCuenta) {
  return p.oportunidades.map((o) => ({
    ...o,
    porque: o.porque === p.primera.hoy ? null : o.porque,
    cambia: o.cambia === o.beneficio ? null : o.cambia,
  }))
}
