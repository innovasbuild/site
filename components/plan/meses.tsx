import { PageSection } from "@/components/page-section"
import { plan } from "@/content/plan"
import type { PlanCuenta } from "@/lib/plan-schema"

/** Los primeros 90 días: qué se hace cada mes y qué queda funcionando. */
export function Meses({ p }: { p: PlanCuenta }) {
  const { meses: c } = plan[p.idioma]
  return (
    <PageSection
      kicker={{ index: "05", label: c.kicker }}
      posterTitle={c.titulo}
      posterAccent={c.acento}
      soft
      width="lg"
      intro={<p className="mt-6 max-w-2xl text-[17px] leading-[1.6] text-ink-70">{c.intro}</p>}
    >
      <ol className="mt-12 grid gap-10 md:grid-cols-3">
        {p.meses.map((m, i) => (
          <li key={i} className="flex flex-col border-t border-ink pt-5">
            <h3 className="font-display text-xl font-bold text-ink">{`${c.mes} ${i + 1}`}</h3>
            <p className="mt-3 text-base leading-[1.6] text-ink-70">{m.hace}</p>
            <p className="mt-6 text-sm font-bold text-teal">{c.queda}</p>
            <p className="mt-1 text-base leading-[1.6] text-ink">{m.queda}</p>
          </li>
        ))}
      </ol>
    </PageSection>
  )
}
