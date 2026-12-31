import { Fuente } from "@/components/datos/fuente"
import { Dibujo } from "@/components/datos/grafico"
import type { DatoIndustria, Grafico } from "@/lib/grafico"
import type { Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

interface Props {
  datos: (DatoIndustria & { grafico: Grafico })[]
  idioma: Locale
  /** El rótulo que antecede a la fuente ("Fuente", "Source"). */
  fuente: string
  /** Aviso para lectores de pantalla en el link de la fuente. */
  nuevaPestana: string
  /** Nivel del título de cada tarjeta, según debajo de qué título vayan. */
  nivel: 3 | 4
}

/**
 * Los datos de industria como tarjetas con su gráfico, de a dos. Ocupan todo el ancho la primera si es de barras y la
 * última si queda sola. Lo usan el plan y las páginas de industria: los textos llegan por parámetro.
 */
export function TarjetasDatos({ datos, idioma, fuente, nuevaPestana, nivel }: Props) {
  const Titulo = nivel === 4 ? "h4" : "h3"
  const primeraAncha = datos[0]?.grafico.tipo === "barras"
  const quedaSola = (datos.length - (primeraAncha ? 1 : 0)) % 2 === 1
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {datos.map((d, i) => (
        <figure
          key={i}
          className={cn(
            // Título, dibujo y pie comparten filas con la tarjeta de al lado (subgrid): arrancan a la misma altura.
            "row-span-3 grid min-w-0 grid-rows-subgrid gap-y-0 rounded-[20px] border border-line bg-paper p-5 [overflow-wrap:anywhere] sm:p-8",
            ((i === 0 && primeraAncha) || (i === datos.length - 1 && quedaSola)) && "md:col-span-2",
          )}
        >
          <Titulo className="font-display text-lg leading-[1.25] font-bold text-balance text-ink">{d.grafico.titulo}</Titulo>
          <Dibujo grafico={d.grafico} idioma={idioma} />
          <figcaption className="flex max-w-3xl flex-col pt-6">
            <p className="text-base leading-[1.55] text-ink">{d.texto}</p>
            <p className="mt-auto pt-3 text-sm leading-relaxed text-ink-70">
              <Fuente dato={d} fuente={fuente} nuevaPestana={nuevaPestana} />
            </p>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
