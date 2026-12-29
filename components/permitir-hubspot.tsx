"use client"

import { useEffect } from "react"

/**
 * Habilita HubSpot en esta dirección. Las presentaciones y los planes comparten ruta, así que la regla por ruta
 * (nivelSeguimiento) no los distingue: lo dice la página. No va en los planes.
 */
export function PermitirHubspot() {
  useEffect(() => window.__seguimiento?.permitirHubspot(), [])
  return null
}
