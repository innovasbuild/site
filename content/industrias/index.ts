// Con extensiones .ts y sin alias "@/": así los tests cargan el contenido directo con node.
import type { Locale } from "../../lib/i18n.ts"
import type { ContenidoIndustrias, PaginaIndustria } from "./types.ts"
import { industrias as es } from "./es.ts"
import { industrias as en } from "./en.ts"

export type { ContenidoIndustrias, PaginaIndustria, UiIndustrias, ItemTexto, ConsolaCuenta } from "./types.ts"

export const industrias = { es, en } satisfies Record<Locale, ContenidoIndustrias>

export function industriaPorClave(locale: Locale, clave: string): PaginaIndustria | undefined {
  return industrias[locale].lista.find((p) => p.clave === clave)
}
