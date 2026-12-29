"use client"

import { useSyncExternalStore } from "react"
import "./globals.css"
import { PaginaError, tituloError } from "@/components/pagina-error"
import { locales, type Locale } from "@/lib/i18n"

const sinCambios = () => () => {}
const idiomaDeLaRuta = (): Locale => (/^\/en(\/|$)/.test(window.location.pathname) ? "en" : "es")

/**
 * Error al navegar o en el navegador, en cualquier página del sitio. Cuando el servidor no puede armar el documento,
 * Next (16.3.8) responde su propio 500 genérico y no este. No se resuelve con pages/500.tsx: con una carpeta pages/,
 * Vercel sirve el 404 de esa carpeta en lugar de app/global-not-found.tsx.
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
