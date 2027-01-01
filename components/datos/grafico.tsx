import { DibujoDeRubro } from "@/components/datos/dibujos"
import { Figura } from "@/components/datos/figuras"
import { porcentaje, puntosDeCambio, type Grafico } from "@/lib/grafico"
import type { Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

type De<T extends Grafico["tipo"]> = Extract<Grafico, { tipo: T }>

/**
 * El dibujo de un dato. Va con aria-hidden: el texto de la tarjeta dice lo mismo. Los números van en tinta. Las barras
 * se acomodan al ancho de la tarjeta (container query), no al de la ventana.
 */
export function Dibujo({ grafico, idioma }: { grafico: Grafico; idioma: Locale }) {
  return (
    <div aria-hidden data-dibujo={grafico.tipo} className="@container pt-6 text-ink">
      {grafico.tipo === "barras" &&
        (grafico.dibujo ? (
          <DibujoDeRubro dibujo={grafico.dibujo} items={grafico.items} idioma={idioma} />
        ) : (
          <Barras g={grafico} idioma={idioma} />
        ))}
      {grafico.tipo === "cambio" && <Cambio g={grafico} idioma={idioma} />}
      {grafico.tipo === "proporcion" && <Proporcion g={grafico} />}
    </div>
  )
}

// Escala fija de 0 a 100: el ancho de la columna del número es fijo para que todas las pistas midan lo mismo.
function Barras({ g, idioma }: { g: De<"barras">; idioma: Locale }) {
  return (
    <div className="grid gap-5">
      {g.items.map((item, i) => (
        <div
          key={i}
          className="grid grid-cols-[minmax(0,1fr)_4.5rem] items-center gap-x-4 gap-y-1 @md:grid-cols-[11rem_minmax(0,1fr)_4.5rem]"
        >
          <span className="col-span-2 text-base leading-snug font-medium @md:col-span-1">{item.etiqueta}</span>
          {/* La pista llega hasta 100: deja ver la escala, también con la barra en 0. */}
          <span data-pista className="block rounded-r-[4px] bg-line">
            <span className="block h-6 rounded-r-[4px] bg-teal" style={{ width: `${item.valor}%` }} />
          </span>
          <span className="text-right text-lg leading-none font-bold tabular-nums">
            <Cifra texto={porcentaje(item.valor, idioma)} />
          </span>
        </div>
      ))}
    </div>
  )
}

// En cifras tabulares la coma y el punto ocupan lo mismo que un dígito y el decimal se lee separado.
function Cifra({ texto }: { texto: string }) {
  return texto.split(/([.,])/).map((parte, i) =>
    i === 1 ? (
      <span key={i} className="normal-nums">
        {parte}
      </span>
    ) : (
      parte
    ),
  )
}

const PUNTO = {
  lleno: "bg-teal",
  anillo: "border-2 border-teal",
  vacio: "bg-line",
} as const

function Marca({ tipo }: { tipo: "lleno" | "anillo" }) {
  return <span data-marca={tipo} className={cn("size-3.5 shrink-0 self-center rounded-full", PUNTO[tipo])} />
}

function Cambio({ g, idioma }: { g: De<"cambio">; idioma: Locale }) {
  const puntos = puntosDeCambio(g.antes.valor, g.ahora.valor)
  // La leyenda sigue a los puntos: el total menor lleva la marca llena y el mayor el anillo. Iguales, los dos llenos.
  const [antes, ahora] = [Math.round(g.antes.valor), Math.round(g.ahora.valor)]
  const marcaAhora = ahora > antes ? "anillo" : "lleno"
  const marcaAntes = antes > ahora ? "anillo" : "lleno"
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
      <div className="grid w-52 shrink-0 grid-cols-10 gap-[5px]">
        {puntos.map((p, i) => (
          <span key={i} data-punto={p} className={cn("aspect-square rounded-full", PUNTO[p])} />
        ))}
      </div>
      <div className="grid gap-3">
        <p className="flex items-baseline gap-2.5">
          <Marca tipo={marcaAhora} />
          <span className="font-display text-6xl leading-none font-bold">{porcentaje(g.ahora.valor, idioma)}</span>
          <span className="text-base text-ink-70">{g.ahora.anio}</span>
        </p>
        <p className="flex items-baseline gap-2.5">
          <Marca tipo={marcaAntes} />
          <span className="text-lg leading-none font-bold">{porcentaje(g.antes.valor, idioma)}</span>
          <span className="text-base text-ink-70">{g.antes.anio}</span>
        </p>
      </div>
    </div>
  )
}

// Siempre cinco por fila: hasta diez figuras, todas del mismo tamaño en cualquier tarjeta.
function Proporcion({ g }: { g: De<"proporcion"> }) {
  return (
    <div className="grid max-w-[22rem] grid-cols-5 gap-x-3 gap-y-4">
      {Array.from({ length: g.de }, (_, i) => (
        <Figura key={i} nombre={g.figura} llena={i < g.cuenta} />
      ))}
    </div>
  )
}
