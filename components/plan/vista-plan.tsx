"use client"

import { useEffect, useRef } from "react"
import { hayQueRecargar } from "@/lib/informe-flujo"
import { medirPlan } from "@/lib/medicion"

/** Registra que se abrió un plan, sin ningún dato del plan. */
export function VistaPlan() {
  const medido = useRef(false)
  useEffect(() => {
    if (medido.current) return
    medido.current = true
    const s = window.__seguimiento
    // <Seguimiento /> está por recargar: GA4 todavía tiene la dirección completa, con la empresa.
    if (s && hayQueRecargar(window.location.pathname, s.hechos, s.conHubspot())) return
    medirPlan()
  }, [])
  return null
}
