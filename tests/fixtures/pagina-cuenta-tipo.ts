// Si el esquema y PresentacionCuenta se desalinean, esto rompe el `tsc` de `pnpm test`.
import type { PresentacionCuenta } from "../../content/cuentas/types"
import type { PaginaCuenta } from "../../lib/pagina-cuenta-schema.ts"
import fixture from "./pagina-cuenta-prune.json"

export const delEsquema: PaginaCuenta = fixture as PaginaCuenta
export const p: PresentacionCuenta = delEsquema
