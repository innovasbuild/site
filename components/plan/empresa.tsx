import { PageSection } from "@/components/page-section"
import { plan } from "@/content/plan"
import type { DimensionPlan, PlanCuenta } from "@/lib/plan-schema"

/** En el orden del quiz. */
const DIMENSIONES: DimensionPlan[] = ["uso_ia", "criterio", "datos", "reglas"]

/** Las cuatro dimensiones con lo que respondió la persona. Sin puntaje: no es una nota. */
export function Empresa({ p }: { p: PlanCuenta }) {
  const { empresa: c } = plan[p.idioma]
  return (
    <PageSection
      kicker={{ index: "02", label: c.kicker }}
      posterTitle={c.titulo}
      posterAccent={c.acento}
      width="lg"
      intro={<p className="mt-6 max-w-2xl text-[17px] leading-[1.6] text-ink-70">{c.intro}</p>}
    >
      <div className="mt-12 border-b border-line">
        {DIMENSIONES.map((clave) => {
          const d = c.dimensiones[clave]
          return (
            <div key={clave} className="grid gap-x-10 gap-y-3 border-t border-line py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,2fr)]">
              <h3 className="font-display text-xl font-bold text-ink">{d.nombre}</h3>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-plum">{c.respondiste}</p>
                <p className="mt-1 text-[17px] leading-[1.5] font-medium text-ink">{d.respuestas[p.empresa[clave]]}</p>
              </div>
              <p className="text-[15px] leading-[1.6] text-ink-70">{d.importa}</p>
            </div>
          )
        })}
      </div>
    </PageSection>
  )
}
