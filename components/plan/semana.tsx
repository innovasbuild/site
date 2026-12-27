import { PageSection } from "@/components/page-section"
import { plan } from "@/content/plan"
import type { PlanCuenta } from "@/lib/plan-schema"

/** Tres acciones que la empresa puede hacer sola. */
export function Semana({ p }: { p: PlanCuenta }) {
  const { semana: c } = plan[p.idioma]
  return (
    <PageSection
      kicker={{ index: "06", label: c.kicker }}
      posterTitle={c.titulo}
      posterAccent={c.acento}
      width="lg"
      intro={<p className="mt-6 max-w-2xl text-[17px] leading-[1.6] text-ink-70">{c.intro}</p>}
    >
      <ol className="mt-10 border-b border-line">
        {p.semana.map((accion, i) => (
          <li key={i} className="flex gap-6 border-t border-line py-6">
            <span aria-hidden className="font-display text-2xl leading-none font-medium text-plum">{i + 1}</span>
            <span className="min-w-0 text-md leading-[1.5] text-ink">{accion}</span>
          </li>
        ))}
      </ol>
    </PageSection>
  )
}
