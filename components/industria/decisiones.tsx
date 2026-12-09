import { PageSection } from "@/components/page-section"
import type { PaginaIndustria } from "@/content/industrias"

/** Decisiones que hoy dependen del criterio de alguien, contra cómo se resuelven con el criterio escrito. */
export function Decisiones({ p, index }: { p: PaginaIndustria; index: string }) {
  const { titulo, bajada, rotuloHoy, rotuloCon, items } = p.decisiones
  return (
    <PageSection
      kicker={{ index, label: p.nombre }}
      posterTitle={titulo}
      width="lg"
      intro={bajada && <p className="mt-6 max-w-2xl text-[17px] leading-[1.6] text-ink-70">{bajada}</p>}
    >
      <div className="mt-10 divide-y divide-line border-y border-line">
        {items.map((it) => (
          <div key={it.titulo} className="grid gap-4 py-6 md:grid-cols-[1fr_1.3fr_1.3fr] md:gap-8">
            <h3 className="font-display text-lg font-bold text-ink">{it.titulo}</h3>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-ink-40">{rotuloHoy}</p>
              <p className="mt-1.5 text-[15px] leading-[1.55] text-ink-70">{it.hoy}</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-teal">{rotuloCon}</p>
              <p className="mt-1.5 text-[15px] leading-[1.55] text-ink">{it.con}</p>
            </div>
          </div>
        ))}
      </div>
    </PageSection>
  )
}
