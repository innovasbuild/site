"use client"

import { useSyncExternalStore } from "react"
import "./globals.css"
import { PaginaError, tituloError } from "@/components/pagina-error"
import { locales, type Locale } from "@/lib/i18n"

const sinCambios = () => () => {}
const idiomaDeLaRuta = (): Locale => (/^\/en(\/|$)/.test(window.location.pathname) ? "en" : "es")

/**
 * Error al navegar o en el navegador, en cualquier página del sitio. Cuando falla el servidor, el documento es
 * pages/500.tsx.
 */
export default function GlobalError() {
  const idioma = useSyncExternalStore(sinCambios, idiomaDeLaRuta, () => null)
  const idiomas = idioma ? [idioma] : locales
  return (
    <html lang={idiomas[0]}>
      <head>
        <title>{tituloError(idiomas)}</title>
        {/* La dirección puede llevar la empresa y el código: a la página siguiente viaja solo el origen. */}
        <meta name="referrer" content="strict-origin" />
      </head>
      <body>
        <PaginaError idiomas={idiomas} />
      </body>
    </html>
  )
}
