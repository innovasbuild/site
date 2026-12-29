// Con extensiones .ts y sin alias "@/": así los tests cargan el contenido directo con node.
import type { Locale } from "../../lib/i18n.ts"
import type { Widen } from "../types.ts"
import type { DimensionPlan, FrenoPlan, NivelPlan } from "../../lib/plan-schema.ts"
import * as es from "./es.ts"
import * as en from "./en.ts"

type ContenidoPlan = Widen<typeof es> & {
  niveles: Record<NivelPlan, unknown>
  empresa: { dimensiones: Record<DimensionPlan, unknown> }
  cierre: { frenos: Record<FrenoPlan, unknown> }
}

/** Los textos fijos de la página del plan. Lo propio de cada empresa llega de la plataforma. */
export const plan = { es, en } satisfies Record<Locale, ContenidoPlan>
