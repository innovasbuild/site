import { Arrow } from "@/components/arrow"
import { PageSection } from "@/components/page-section"
import { plan } from "@/content/plan"
import type { PlanCuenta } from "@/lib/plan-schema"

/** Adopción de IA en la industria, con la fuente de cada dato, y qué la suele frenar. */
export function Industria({ p }: { p: PlanCuenta }) {
  const { industria: c, nuevaPestana } = plan[p.idioma]
  const { nombre, evidencia, adopcion, frenos } = p.industria
  const { kicker, titulo, acento } = nombre ? { kicker: nombre, titulo: c.titulo, acento: c.acento } : c.sinNombre
  return (
    <PageSection
      kicker={{ index: "01", label: kicker }}
      posterTitle={titulo}
      posterAccent={acento}
      soft
      width="lg"
      intro={evidencia === "hipotesis" && <p className="mt-6 max-w-2xl text-[17px] leading-[1.6] text-ink-70">{c.hipotesis}</p>}
    >
      <div className="mt-12 grid gap-12 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-14">
        <div>
          <h3 className="font-display text-xl font-bold text-ink">{c.adopcion}</h3>
          <ul className="mt-5">
            {adopcion.map((a, i) => (
              <li key={i} className="border-t border-line py-5">
                <p className="text-[17px] leading-[1.55] text-ink">{a.texto}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-70">
                  {c.fuente}:{" "}
                  <a
                    href={a.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                  >
                    {a.fuente}
                    <span className="sr-only"> ({nuevaPestana})</span>
                  </a>
                  {` · ${a.anio} · ${a.region}`}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-xl font-bold text-ink">{c.frenos}</h3>
          <ul className="mt-5">
            {frenos.map((f, i) => (
              <li key={i} className="flex gap-3 border-t border-line py-5 text-[17px] leading-[1.55] text-ink-70">
                <Arrow className="mt-[0.45em] text-teal" />
                <span className="min-w-0">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PageSection>
  )
}
