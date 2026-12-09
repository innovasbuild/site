import { PageSection } from "@/components/page-section"
import type { PaginaIndustria } from "@/content/industrias"

/** Dónde se va el tiempo en el rubro: un párrafo corto por dolor. */
export function Dolores({ p, index }: { p: PaginaIndustria; index: string }) {
  return (
    <PageSection kicker={{ index, label: p.nombre }} posterTitle={p.dolores.titulo} width="lg">
      <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
        {p.dolores.items.map((d) => (
          <div key={d.titulo} className="border-t border-line pt-5">
            <h3 className="font-display text-xl font-bold text-ink">{d.titulo}</h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-ink-70">{d.texto}</p>
          </div>
        ))}
      </div>
    </PageSection>
  )
}
