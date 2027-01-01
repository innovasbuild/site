import { useId, type ReactNode } from "react"
import { piezas, porcentaje, type DIBUJOS, type Grafico } from "@/lib/grafico"
import type { Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

type G = Extract<Grafico, { tipo: "barras" }>
type Props = { items: G["items"]; idioma: Locale }

/**
 * Los dibujos de rubro de un gráfico de barras. Lo pintado es siempre proporcional al valor sobre 100, y el número va
 * escrito al lado. `carga` y `muro` reparten cien piezas entre los ítems; los demás llenan un objeto por ítem.
 */
export function DibujoDeRubro({ dibujo, ...p }: Props & { dibujo: (typeof DIBUJOS)[number] }) {
  switch (dibujo) {
    case "carga":
      return <Cien {...p} Escena={Carga} />
    case "muro":
      return <Cien {...p} Escena={Muro} />
    case "pallets":
      return <Columnas {...p} Objeto={Pallet} className="grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] gap-6" />
    case "cajas":
      return <Columnas {...p} Objeto={Caja} className="grid-cols-2 gap-5 text-center" />
    case "torres":
      return <Columnas {...p} Objeto={Torre} className="grid-cols-2 gap-5 text-center" />
    case "silos":
      return <Columnas {...p} Objeto={Silo} className="grid-cols-2 gap-5 text-center" />
    case "espigas":
      return <Columnas {...p} Objeto={Espigas} className="grid-cols-2 gap-6" />
    case "bolsas":
      return <Columnas {...p} Objeto={Bolsa} className="grid-cols-2 gap-5 text-center" />
    case "camiones":
      return <Filas {...p} Objeto={Camion} />
    case "contenedores":
      return <Filas {...p} Objeto={Contenedor} />
  }
}

function Svg({ ancho, alto, tope, className, children }: { ancho: number; alto: number; tope?: boolean; className?: string; children: ReactNode }) {
  return (
    <svg
      viewBox={`0 0 ${ancho} ${alto}`}
      fill="none"
      className={cn("mx-auto block w-full", className)}
      style={tope ? { maxWidth: ancho } : undefined}
    >
      {children}
    </svg>
  )
}

const serie = (n: number) => Array.from({ length: n }, (_, i) => i)

function Columnas({ items, idioma, Objeto, className }: Props & { Objeto: (p: { valor: number }) => ReactNode; className: string }) {
  return (
    <div className={cn("grid", className)}>
      {items.map((item, i) => (
        <div key={i}>
          <Objeto valor={item.valor} />
          <p className="pt-2.5 text-xl leading-tight font-bold">{porcentaje(item.valor, idioma)}</p>
          <p className="text-base leading-snug">{item.etiqueta}</p>
        </div>
      ))}
    </div>
  )
}

function Filas({ items, idioma, Objeto }: Props & { Objeto: (p: { valor: number }) => ReactNode }) {
  return (
    <div className="grid gap-5">
      {items.map((item, i) => (
        <div key={i}>
          <div className="flex items-baseline justify-between gap-3 pb-2">
            <span className="text-base leading-snug font-medium">{item.etiqueta}</span>
            <span className="text-lg leading-none font-bold whitespace-nowrap">{porcentaje(item.valor, idioma)}</span>
          </div>
          <Objeto valor={item.valor} />
        </div>
      ))}
    </div>
  )
}

/** Un rectángulo con `valor` por ciento de su área pintada, desde la izquierda o desde abajo. */
function Lleno({ x, y, ancho, alto, valor, vertical }: { x: number; y: number; ancho: number; alto: number; valor: number; vertical?: boolean }) {
  const parte = ((vertical ? alto : ancho) * valor) / 100
  return (
    <>
      <rect x={x} y={y} width={ancho} height={alto} className="fill-line" />
      <rect
        data-lleno={valor}
        x={x}
        y={vertical ? y + alto - parte : y}
        width={vertical ? ancho : parte}
        height={vertical ? parte : alto}
        className="fill-teal"
      />
    </>
  )
}

function Rueda({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} className="fill-ink" />
      <circle cx={x} cy={y} r={r * 0.42} className="fill-paper" />
    </>
  )
}

function Camion({ valor }: { valor: number }) {
  return (
    <Svg ancho={440} alto={104} tope>
      <Lleno x={6} y={6} ancho={320} alto={66} valor={valor} />
      <path d={serie(9).map((i) => `M${38 + 32 * i} 6v66`).join("")} strokeWidth={2} className="stroke-paper" />
      <rect x={6} y={6} width={320} height={66} rx={3} strokeWidth={2.5} className="stroke-ink" />
      <path d="M334 80V30q0-5 5-5h46q6 0 9 5l19 29q3 4 3 9v12Z" className="fill-ink" />
      <path d="M362 34h20q3 0 5 3l12 20h-37Z" className="fill-paper" />
      <path d="M6 80h410" strokeWidth={4} className="stroke-ink" />
      {[56, 82, 370].map((x) => (
        <Rueda key={x} x={x} y={86} r={12} />
      ))}
      <path d="M0 100h440" strokeWidth={2} className="stroke-line" />
    </Svg>
  )
}

function Contenedor({ valor }: { valor: number }) {
  return (
    <Svg ancho={440} alto={84} tope>
      <Lleno x={6} y={10} ancho={428} alto={62} valor={valor} />
      <path d={serie(19).map((i) => `M${(27.4 + 21.4 * i).toFixed(1)} 16v50`).join("")} strokeWidth={2} className="stroke-paper" />
      <rect x={6} y={10} width={428} height={62} strokeWidth={3} className="stroke-ink" />
      <path d="M2 6h12v10H2ZM426 6h12v10h-12ZM2 66h12v10H2ZM426 66h12v10h-12Z" className="fill-ink" />
    </Svg>
  )
}

function Caja({ valor }: { valor: number }) {
  return (
    <Svg ancho={200} alto={160} tope>
      <path d="M30 34 8 12M170 34l22-22" strokeWidth={4} strokeLinecap="round" className="stroke-ink" />
      <Lleno x={30} y={34} ancho={140} alto={118} valor={valor} vertical />
      <rect x={30} y={34} width={140} height={118} strokeWidth={3} className="stroke-ink" />
    </Svg>
  )
}

function Torre({ valor }: { valor: number }) {
  return (
    <Svg ancho={200} alto={190} tope>
      <Lleno x={50} y={30} ancho={80} alto={150} valor={valor} vertical />
      <path
        d={serie(9).map((i) => `M50 ${45 + 15 * i}h80`).join("") + "M70 30v150M90 30v150M110 30v150"}
        strokeWidth={2}
        className="stroke-paper"
      />
      <rect x={50} y={30} width={80} height={150} strokeWidth={2.5} className="stroke-ink" />
      <path
        d="M158 180V14M166 180V14M158 166l8-14-8-14 8-14-8-14 8-14-8-14 8-14-8-14 8-14-8-14M72 14h112M162 4 84 14M162 4l20 10M162 4v10M92 14v9"
        strokeWidth={2}
        className="stroke-ink"
      />
      <path d="M0 182h200" strokeWidth={4} className="stroke-ink" />
    </Svg>
  )
}

function Silo({ valor }: { valor: number }) {
  return (
    <Svg ancho={200} alto={190} tope>
      <Lleno x={46} y={54} ancho={108} alto={124} valor={valor} vertical />
      <path d={serie(7).map((i) => `M46 ${69.5 + 15.5 * i}h108`).join("")} strokeWidth={2} className="stroke-paper" />
      <rect x={46} y={54} width={108} height={124} strokeWidth={3} className="stroke-ink" />
      <path d="M38 54 92 18h16l54 36Z" strokeLinejoin="round" strokeWidth={3} className="fill-ink stroke-ink" />
      <path d="M92 18V8h16v10M100 8h78v170M166 54v124" strokeWidth={3} className="stroke-ink" />
      <path d={serie(9).map((i) => `M166 ${66 + 13 * i}h12`).join("")} strokeWidth={2} className="stroke-ink" />
      <path d="M0 181h200" strokeWidth={5} className="stroke-ink" />
    </Svg>
  )
}

function Bolsa({ valor }: { valor: number }) {
  return (
    <Svg ancho={200} alto={190} tope>
      <Lleno x={40} y={30} ancho={120} alto={146} valor={valor} vertical />
      <path d="M40 30 30 12h140l-10 18M40 176l-10 8h140l-10-8" strokeLinejoin="round" strokeWidth={3} className="stroke-ink" />
      <path d="M36 21h128" strokeWidth={3} strokeDasharray="7 5" className="stroke-ink" />
      <rect x={40} y={30} width={120} height={146} strokeWidth={3} className="stroke-ink" />
      <g transform="translate(64 50) scale(3)">
        <path d={ESPIGA} strokeWidth={0.8} strokeLinejoin="round" className="fill-paper stroke-ink" />
        <path d="M12 21v9" strokeWidth={0.9} className="stroke-ink" />
      </g>
    </Svg>
  )
}

// Una espiga en una caja de 24 por 30: el grano de la punta y tres pares a los lados.
const ESPIGA =
  "M12 0q3 3 0 7q-3-4 0-7Z" + serie(3).map((i) => `M12 ${11 + 5 * i}q0-5 5-6.5q1 5-5 6.5ZM12 ${11 + 5 * i}q0-5-5-6.5q-1 5 5 6.5Z`).join("")

// Cien espigas por ítem, de abajo hacia arriba.
function Espigas({ valor }: { valor: number }) {
  const llenas = Math.round(valor)
  return (
    <Svg ancho={204} alto={262}>
      {serie(100).map((i) => {
        const llena = i < llenas
        return (
          <g
            key={i}
            data-pieza={llena ? "llena" : "vacia"}
            transform={`translate(${(i % 10) * 20 - 0.5} ${228 - Math.floor(i / 10) * 25}) scale(0.9)`}
            strokeWidth={1}
            className={llena ? "fill-teal stroke-teal" : "stroke-ink-40"}
          >
            <path d={ESPIGA} />
            <path d="M12 21v6" />
          </g>
        )
      })}
      <path d="M0 257h204" strokeWidth={4} className="stroke-ink" />
    </Svg>
  )
}

// Cien cajas por pallet, de abajo hacia arriba.
function Pallet({ valor }: { valor: number }) {
  const llenas = Math.round(valor)
  return (
    <Svg ancho={164} alto={152}>
      {serie(100).map((i) => (
        <rect
          key={i}
          data-pieza={i < llenas ? "llena" : "vacia"}
          x={3 + (i % 10) * 16}
          y={120 - Math.floor(i / 10) * 13}
          width={13}
          height={10}
          rx={1}
          className={i < llenas ? "fill-teal stroke-teal" : "stroke-ink-40"}
        />
      ))}
      <path d="M1 136h162M1 148h162M10 136v12M82 136v12M154 136v12" strokeWidth={4} className="stroke-ink" />
    </Svg>
  )
}

// Cuatro tramas que se distinguen también sin color, de la que menos pesa a la que más: el orden de los ítems.
function Pieza({ k, rayas, ...r }: { k: number; rayas: string; x: number; y: number; width: number; height: number }) {
  const trama = [
    { strokeWidth: 1.2, className: "stroke-ink-40" },
    { strokeWidth: 2.4, className: "stroke-teal" },
    { strokeWidth: 1.2, className: "stroke-teal", fill: `url(#${rayas})` },
    { strokeWidth: 1.2, className: "fill-teal stroke-teal" },
  ][k]
  return <rect data-pieza={k} rx={2} {...r} {...trama} />
}

function Rayas({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={id} width={5} height={5} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width={2.2} height={5} className="fill-teal" />
      </pattern>
    </defs>
  )
}

type Escena = (p: { reparto: number[]; filas: number }) => ReactNode

// Las cien piezas van de a veinte por fila si la tarjeta es ancha y de a diez si no: se dibujan las dos y se ve una.
function Cien({ items, idioma, Escena }: Props & { Escena: Escena }) {
  const reparto = piezas(items.map((i) => i.valor))
  const id = useId()
  return (
    <>
      <div className="hidden @xl:block">
        <Escena reparto={reparto} filas={5} />
      </div>
      <div className="@xl:hidden">
        <Escena reparto={reparto} filas={10} />
      </div>
      <div className="grid grid-cols-2 gap-x-5 gap-y-3.5 pt-6 @xl:grid-cols-4">
        {items.map((item, k) => (
          <div key={k} className="flex items-start gap-2.5">
            <svg viewBox="0 0 20 20" fill="none" className="mt-1 size-5 shrink-0">
              <Rayas id={`${id}-${k}`} />
              <Pieza k={k} rayas={`${id}-${k}`} x={2} y={2} width={16} height={16} />
            </svg>
            <div className="min-w-0">
              <p className="text-lg leading-tight font-bold">{porcentaje(item.valor, idioma)}</p>
              <p className="text-base leading-snug">{item.etiqueta}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function Carga({ reparto, filas }: { reparto: number[]; filas: number }) {
  const id = useId()
  const columnas = 100 / filas
  const [w, h] = [columnas * 39 + 18, filas * 27 + 21]
  const ejes = columnas === 20 ? [90, 138, 660, 708, w + 72, w + 134] : [70, 118, 330, w + 50, w + 120]
  return (
    <Svg ancho={w + 194} alto={h + 58}>
      <Rayas id={id} />
      <rect x={8} y={6} width={w} height={h} rx={6} strokeWidth={3} className="stroke-ink" />
      {reparto.map((k, i) => (
        <Pieza key={i} k={k} rayas={id} x={20 + Math.floor(i / filas) * 39} y={18 + (filas - 1 - (i % filas)) * 27} width={33} height={21} />
      ))}
      <path d={`M${w + 8} ${h - 14}h18`} strokeWidth={5} className="stroke-ink" />
      <g transform={`translate(${w - 798} ${h - 156})`}>
        <path d="M824 166V52q0-8 8-8h84q10 0 15 9l30 50q5 7 5 15v48Z" className="fill-ink" />
        <path d="M878 60h34q5 0 8 5l21 37h-63Z" className="fill-paper" />
      </g>
      <path d={`M8 ${h + 10}h${w + 160}`} strokeWidth={5} className="stroke-ink" />
      {ejes.map((x) => (
        <Rueda key={x} x={x} y={h + 24} r={19} />
      ))}
      <path d={`M0 ${h + 47}h${w + 194}`} strokeWidth={3} className="stroke-line" />
    </Svg>
  )
}

function Muro({ reparto, filas }: { reparto: number[]; filas: number }) {
  const id = useId()
  const ancho = (100 / filas) * 48 + 34
  return (
    <Svg ancho={ancho} alto={filas * 29 + 21}>
      <Rayas id={id} />
      {reparto.map((k, i) => {
        const fila = filas - 1 - (i % filas)
        return <Pieza key={i} k={k} rayas={id} x={6 + Math.floor(i / filas) * 48 + (fila % 2) * 24} y={6 + fila * 29} width={43} height={24} />
      })}
      <path d={`M0 ${filas * 29 + 13}h${ancho}`} strokeWidth={5} className="stroke-ink" />
    </Svg>
  )
}
