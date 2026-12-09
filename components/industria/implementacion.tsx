import { PageSection } from "@/components/page-section"
import { StepCards } from "@/components/step-cards"
import type { PaginaIndustria } from "@/content/industrias"

/** Cómo se implementa: el texto del método y las cuatro fases (Radar, Ola 0, 1 y 2). */
export function Implementacion({ p, index }: { p: PaginaIndustria; index: string }) {
  const { titulo, texto, fases } = p.implementacion
  return (
    <PageSection
      kicker={{ index, label: p.nombre }}
      posterTitle={titulo}
      soft
      width="lg"
      intro={<p className="mt-6 max-w-2xl text-[17px] leading-[1.6] text-ink-70">{texto}</p>}
    >
      <div className="mt-10">
        <StepCards steps={fases.map((f) => ({ title: f.titulo, description: f.texto }))} />
      </div>
    </PageSection>
  )
}
