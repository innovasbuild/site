import { Arrow } from "@/components/arrow"
import { PageSection } from "@/components/page-section"
import type { PaginaIndustria } from "@/content/industrias"

/** Procesos que se pueden automatizar, por área del rubro: las tareas y la skill que las toma. */
export function Procesos({ p, index }: { p: PaginaIndustria; index: string }) {
  const { titulo, bajada, areas } = p.procesos
  return (
    <PageSection
      kicker={{ index, label: p.nombre }}
      posterTitle={titulo}
      soft
      width="lg"
      intro={bajada && <p className="mt-6 max-w-2xl text-[17px] leading-[1.6] text-ink-70">{bajada}</p>}
    >
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {areas.map((a) => (
          <div key={a.nombre} className="rounded border border-ink bg-paper p-6">
            <h3 className="font-display text-xl font-bold text-ink">{a.nombre}</h3>
            <ul className="mt-4 space-y-2">
              {a.tareas.map((t) => (
                <li key={t} className="flex gap-2 text-[15px] leading-[1.55] text-ink-70">
                  <Arrow className="mt-[0.45em] text-teal" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-line pt-4 font-mono text-xs uppercase tracking-wider text-teal">{a.skill}</p>
          </div>
        ))}
      </div>
    </PageSection>
  )
}
