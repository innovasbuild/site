// Links al quiz desde el resto del sitio, con el origen y, si se conoce, el rubro: la persona arranca en la pregunta 2.
// Sin alias "@/" ni next/*, para que node --test lo cargue directo.

import type { Vertical } from "./blog-schema.ts"
import { pathFor, type ClaveIndustria, type Locale } from "./i18n.ts"
import type { Origen, Rubro } from "./quiz.ts"

/** El rubro del quiz de cada página de industria. Una industria nueva sin rubro no compila. */
export const RUBRO_DE_INDUSTRIA: Record<ClaveIndustria, Rubro> = {
  agroindustria: "agroindustria-granos",
  salud: "salud",
  manufactura: "industria-manufacturera",
  seguros: "seguros",
  "credito-fintech": "credito-fintech",
  logistica: "logistica",
  construccion: "construccion",
  "servicios-profesionales": "servicios-profesionales",
  "distribucion-mayorista": "distribucion-mayorista",
}

/** El rubro del quiz de cada vertical del blog. transversal no es de ninguno. */
export const RUBRO_DE_VERTICAL: Record<Vertical, Rubro | undefined> = {
  "agroindustria-granos": "agroindustria-granos",
  "industria-manufacturera": "industria-manufacturera",
  "servicios-profesionales": "servicios-profesionales",
  seguros: "seguros",
  "distribucion-mayorista": "distribucion-mayorista",
  "retail-alimenticio": "retail-alimenticio",
  transversal: undefined,
}

/** La dirección del quiz. Lo que escribe lo lee leerLink (lib/quiz.ts). */
export function enlaceQuiz(locale: Locale, { origen, rubro }: { origen: Origen; rubro?: Rubro }): string {
  return `${pathFor("/informe", locale)}?${new URLSearchParams({ ...(rubro && { rubro }), origen })}`
}
