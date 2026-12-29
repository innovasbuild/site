"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { hayQueRecargar, nivelSeguimiento } from "@/lib/informe-flujo"
import { fijarPagina } from "@/lib/medicion"

declare global {
  interface Window {
    __seguimiento?: {
      hechos: Record<string, boolean>
      conHubspot: () => boolean
      permitirHubspot: () => void
      cargar: () => void
      recargar: () => void
    }
  }
}

/**
 * Ajusta los trackers del layout al navegar sin cambiar de documento. Si ya corrió uno que la ruta nueva no permite,
 * recarga; si no, carga los que falten. Mira location, igual que los scripts inline: con la misma ruta y la misma
 * regla, un documento recién cargado nunca pide otra recarga.
 *
 * Los links que entran o salen de una página restringida abren un documento nuevo (REGISTRO_SEGUIMIENTO), así que esto
 * es la red para el resto de los casos. No usar router.push ahí: la vista automática de GA4 llevaría la dirección
 * completa. Usar window.location.assign.
 */
export function Seguimiento() {
  const pathname = usePathname()
  const restringida = useRef(false)
  useEffect(() => {
    const seguimiento = window.__seguimiento
    if (!seguimiento) return
    const ruta = window.location.pathname
    if (hayQueRecargar(ruta, seguimiento.hechos, seguimiento.conHubspot())) return seguimiento.recargar()
    const antes = restringida.current
    restringida.current = nivelSeguimiento(ruta) !== "todo"
    if (antes || restringida.current) fijarPagina(window.location.href)
    seguimiento.cargar()
  }, [pathname])
  return null
}
