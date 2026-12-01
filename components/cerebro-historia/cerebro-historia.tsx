"use client"

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"
import { iniciarMotor, type ConfigMotor } from "@/components/cerebro-historia/motor"
import "./cerebro-historia.css"

/**
 * Contenedor de la historia del cerebro: el lienzo queda pegado arriba mientras se recorre la historia y se va
 * con ella al terminar, así la barra y el pie del sitio siguen en su lugar. Las secciones llegan como children
 * desde el servidor (el texto está en el HTML); este componente solo arranca el motor.
 */
export function CerebroHistoria({ config, children }: { config: ConfigMotor; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    return iniciarMotor(ref.current, config)
  }, [config])

  const colores = Object.fromEntries(config.lobulos.map((l, i) => [`--ch-l${i}`, l.color])) as CSSProperties

  return (
    <div ref={ref} className="ch" style={colores}>
      <div className="ch-lienzo" aria-hidden>
        <canvas data-ch="lienzo" />
        <div className="ch-velo" />
        <div className="ch-avance">
          <i data-ch="barra" />
        </div>
      </div>
      <div className="ch-main">{children}</div>
    </div>
  )
}
