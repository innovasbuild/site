import type { PresentacionCuenta } from "./types"
import { cookeHellas } from "./cooke-hellas"
import { demo } from "./demo"
import { grupoOmint } from "./grupo-omint"
import { iaeAlumni } from "./iae-alumni"
import { prune } from "./prune"
import { southbay } from "./southbay"

/**
 * Presentaciones por cuenta, publicadas en /central-ia/presentacion/<slug> (noindex, sin par en inglés).
 * Para sumar una cuenta: copiar demo.ts, completar el contrato de types.ts y registrarla acá.
 * Cada cuenta se escribe en el registro de su destinatario (voseo, tuteo o inglés): esta carpeta queda fuera del
 * test de español neutro del sitio.
 */
export const cuentas: Record<string, PresentacionCuenta> = Object.fromEntries([demo, iaeAlumni, grupoOmint, southbay, cookeHellas, prune].map((c) => [c.slug, c]))
