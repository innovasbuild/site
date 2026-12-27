import { Arrow } from "@/components/arrow"
import { ArrowList } from "@/components/arrow-list"
import { PageSection } from "@/components/page-section"
import { BotonReunion } from "@/components/plan/boton-reunion"
import { plan } from "@/content/plan"
import type { PlanCuenta } from "@/lib/plan-schema"

/** La primera oportunidad en detalle. En oliva, lo que pone la gente: el criterio y la aprobación. */
export function Primera({ p }: { p: PlanCuenta }) {
  const { primera: c, reunion, nuevaPestana } = plan[p.idioma]
  const { primera } = p
  const h4 = "font-display text-lg font-bold text-ink"
  return (
    <div id="primera" className="scroll-mt-20">
      <PageSection kicker={{ index: "04", label: c.kicker }} posterTitle={c.titulo} posterAccent={c.acento} width="lg">
        <h3 className="mt-6 max-w-3xl font-display text-xl font-medium text-ink">{p.oportunidades[0].tarea}</h3>

        <div className="mt-10 grid items-stretch gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-6">
          <div className="rounded border border-line bg-paper-soft p-6 md:p-8">
            <h4 className="font-mono text-xs uppercase tracking-wider text-ink-70">{c.hoy}</h4>
            <p className="mt-3 text-[17px] leading-[1.6] text-ink-70">{primera.hoy}</p>
          </div>
          <Arrow long className="mx-auto my-3 rotate-90 self-center text-lg text-teal md:my-0 md:rotate-0" />
          <div className="rounded border border-teal bg-white p-6 md:p-8">
            <h4 className="font-mono text-xs uppercase tracking-wider text-teal">{c.conCentral}</h4>
            <p className="mt-3 text-[17px] leading-[1.6] text-ink">{primera.conCentral}</p>
          </div>
        </div>

        <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-14">
          <div>
            <h4 className={h4}>{c.pasos}</h4>
            <ol className="mt-4">
              {primera.pasos.map((paso, i) => (
                <li key={i} className="flex gap-4 border-t border-line py-4 text-base leading-[1.55] text-ink">
                  <span aria-hidden className="pt-0.5 font-mono text-sm text-teal">{i + 1}</span>
                  <span className="min-w-0">{paso}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-10">
            <div className="border-l-2 border-plum pl-5">
              <h4 className={h4}>{c.criterio}</h4>
              <p className="mt-2 text-base leading-[1.6] text-ink">{primera.criterio}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-70">{c.criterioNota}</p>
            </div>
            <div className="border-l-2 border-plum pl-5">
              <h4 className={h4}>{c.aprueba}</h4>
              <p className="mt-2 text-base leading-[1.6] text-ink">{primera.aprueba}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-70">{c.apruebaNota}</p>
            </div>
            <div>
              <h4 className={h4}>{c.datos}</h4>
              <ArrowList items={primera.datos} className="mt-4" />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start gap-6 border-t border-ink pt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl font-display text-lg leading-snug text-ink">{reunion.texto}</p>
          <BotonReunion href={p.cierre.reunion} texto={reunion.boton} nuevaPestana={nuevaPestana} />
        </div>
      </PageSection>
    </div>
  )
}
