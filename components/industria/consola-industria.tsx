import { Consola } from "@/components/cerebro-historia/consola"
import type { ConsolaCuenta } from "@/content/industrias"
import "@/components/cerebro-historia/cerebro-historia.css"

/** Colores de los lóbulos que usa la consola (barras de resultado), los mismos tokens oscuros de la historia. */
const COLORES = ["#5CC4B0", "#D4F36B", "#8FB8FF", "#F2A65A"]

/**
 * Banda oscura con la consola de skills de las páginas de cuenta, reusada tal cual. Va dentro de `.ch` para tomar su
 * hoja de estilos; sin el motor de la historia (.ch-js) todo queda visible. El rótulo de datos inventados lo muestra
 * la consola en su cabecera.
 */
export function ConsolaIndustria({ sistema, consola }: { sistema: string; consola: ConsolaCuenta }) {
  return (
    <section className="ch">
      <div className="ch-sec">
        <div className="ch-wrap">
          <div className="ch-head ch-centro">
            <p className="ch-eyebrow">{consola.eyebrow}</p>
            <h2 className="ch-h2">{consola.titulo}</h2>
          </div>
          <Consola sistema={sistema} consola={consola} colores={COLORES} />
          <p className="ch-demo-note">{consola.nota}</p>
        </div>
      </div>
    </section>
  )
}
