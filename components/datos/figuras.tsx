import type { FIGURAS } from "@/lib/grafico"
import { cn } from "@/lib/utils"

type Nombre = (typeof FIGURAS)[number]

// Todas en la misma caja de 48: apoyan en y=44 y el trazo mide 2 px a cualquier tamaño. `detalle` se calca en color papel
// sobre la figura llena y en tinta sobre el contorno; `marca` solo va en la llena (un tilde en un escudo vacío diría que sí).
const TRAZOS: Record<Nombre, { silueta: string; detalle?: string; marca?: string }> = {
  persona: {
    silueta: "M24 4a9 9 0 1 1 0 18a9 9 0 0 1 0-18Z M8 44v-4c0-8.5 7-13 16-13s16 4.5 16 13v4Z",
  },
  edificio: {
    silueta: "M10 44V5h28v39Z",
    detalle: "M17 13h4 M27 13h4 M17 21h4 M27 21h4 M17 29h4 M27 29h4 M21 44v-7h6v7",
  },
  escudo: {
    silueta: "M24 4l17 6v13c0 10-7 17-17 21C14 40 7 33 7 23V10Z",
    marca: "M16 23l6 6 11-12",
  },
  fabrica: {
    silueta: "M5 44V6h9v19l10-7v7l10-7v7l9-6v25Z",
    detalle: "M11 35h4 M22 35h4 M33 35h4",
  },
  hospital: {
    silueta: "M4 44V22h8V5h24v17h8v22Z",
    detalle: "M24 11v12 M18 17h12 M20 44v-9h8v9",
  },
}

/** Una figura de un gráfico de proporción, llena o en contorno. Es decorativa: el dato está escrito aparte. */
export function Figura({ nombre, llena }: { nombre: Nombre; llena: boolean }) {
  const { silueta, detalle, marca } = TRAZOS[nombre]
  const trazo = { strokeWidth: 2, vectorEffect: "non-scaling-stroke" } as const
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      data-llena={llena}
      className={cn("aspect-square w-full", llena ? "text-teal" : "text-ink-40")}
    >
      <path d={silueta} {...trazo} stroke="currentColor" fill={llena ? "currentColor" : "none"} />
      {detalle && <path d={detalle} {...trazo} className={llena ? "stroke-paper" : "stroke-current"} />}
      {llena && marca && <path d={marca} strokeWidth={4} vectorEffect="non-scaling-stroke" className="stroke-paper" />}
    </svg>
  )
}
