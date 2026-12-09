"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { conSeguimiento } from "@/lib/informe-flujo"
import { publicPath } from "@/lib/i18n"

declare global {
  interface Window {
    __seguimiento?: { cargar: () => void }
  }
}

/**
 * Carga los trackers del layout al navegar con next/link a una página que los lleva (por ejemplo, de la espera del
 * informe a /contacto). La guarda de los scripts inline mira la ruta una sola vez por documento. cargar() es
 * idempotente: en las páginas normales los trackers ya corrieron y no se cargan dos veces.
 */
export function Seguimiento() {
  const pathname = usePathname()
  useEffect(() => {
    // publicPath por si llega la ruta interna (/es/informe/generar).
    if (conSeguimiento(publicPath(pathname))) window.__seguimiento?.cargar()
  }, [pathname])
  return null
}
