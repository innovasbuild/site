import { notFound } from "next/navigation"
import { isLocale, type Locale } from "./i18n.ts"

/**
 * Idioma de la ruta (root param `lang`) o 404. Las URLs con extensión (/fr.json) no pasan por el proxy y llegan a
 * app/[lang] con cualquier valor; layout y página se renderizan en paralelo, así que cada página lo valida.
 */
export function localeOrNotFound(lang: string): Locale {
  if (!isLocale(lang)) notFound()
  return lang
}
