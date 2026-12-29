import { PageSection } from "@/components/page-section"
import { BotonReunion } from "@/components/plan/boton-reunion"
import { plan } from "@/content/plan"
import type { PlanCuenta } from "@/lib/plan-schema"

/** Lo que el plan no puede saber, la respuesta al freno que eligió la persona, y el Radar con su precio. */
export function Cierre({ p }: { p: PlanCuenta }) {
  const { cierre: c, reunion, nuevaPestana } = plan[p.idioma]
  const freno = c.frenos[p.cierre.freno]
  return (
    <PageSection
      kicker={{ index: "07", label: c.kicker }}
      posterTitle={c.titulo}
      posterAccent={c.acento}
      soft
      width="lg"
      intro={<p className="mt-6 max-w-2xl text-[17px] leading-[1.6] text-ink-70">{c.intro}</p>}
    >
      <div className="mt-12 grid gap-x-14 gap-y-8 md:grid-cols-2">
        {c.falta.map((f) => (
          <div key={f.titulo} className="border-t border-line pt-5">
            <h3 className="font-display text-xl font-bold text-ink">{f.titulo}</h3>
            <p className="mt-2 text-base leading-[1.6] text-ink-70">{f.texto}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 border-l-2 border-plum pl-6">
        <p className="font-mono text-xs uppercase tracking-wider text-plum">{c.frenoRotulo}</p>
        <h3 className="mt-3 font-display text-xl font-bold text-ink">{freno.titulo}</h3>
        <p className="mt-2 max-w-3xl text-[17px] leading-[1.6] text-ink-70">{freno.texto}</p>
      </div>

      <div className="mt-14 grid gap-10 rounded bg-ink p-6 text-paper md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-14 md:p-12">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-teal-dark">{c.radar.rotulo}</p>
          <h3 className="mt-3 font-display text-2xl font-medium">{c.radar.titulo}</h3>
          <p className="mt-4 text-[17px] leading-[1.6] text-paper/80">{c.radar.texto}</p>
          <p className="mt-6 font-display text-xl">{c.radar.precio}</p>
          <p className="mt-1 text-sm leading-relaxed text-paper/80">{c.radar.precioNota}</p>
        </div>
        <div className="flex flex-col items-start justify-center gap-6 border-t border-paper/20 pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-14">
          <p className="font-display text-lg leading-snug">{c.radar.invitacion}</p>
          <BotonReunion href={p.cierre.reunion} texto={reunion.boton} nuevaPestana={nuevaPestana} surface="dark" />
        </div>
      </div>
    </PageSection>
  )
}
