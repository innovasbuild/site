import { PageSection } from "@/components/page-section"
import { plan } from "@/content/plan"
import { oportunidadesSinRepetir, type PlanCuenta } from "@/lib/plan-schema"
import { cn } from "@/lib/utils"

/** Las tres oportunidades en su orden: la primera a todo el ancho y las otras dos debajo. */
export function Oportunidades({ p }: { p: PlanCuenta }) {
  const { oportunidades: c } = plan[p.idioma]
  return (
    <PageSection
      kicker={{ index: "03", label: c.kicker }}
      posterTitle={c.titulo}
      posterAccent={c.acento}
      soft
      width="lg"
      intro={<p className="mt-6 max-w-2xl text-[17px] leading-[1.6] text-ink-70">{c.intro}</p>}
    >
      <ol className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
        {oportunidadesSinRepetir(p).map((o, i) => {
          const esPrimera = i === 0
          const detalles = [
            { rotulo: c.porque, texto: o.porque },
            { rotulo: c.cambia, texto: o.cambia },
          ].filter((d) => d.texto)
          return (
            <li key={i} className={esPrimera ? "rounded border border-ink bg-paper p-6 md:col-span-2 md:p-10" : "border-t border-ink pt-6"}>
              <p className="font-mono text-xs uppercase tracking-wider text-teal">
                {`0${i + 1}`}
                {esPrimera && ` · ${c.primera}`}
              </p>
              <h3 className={cn("mt-3 font-display font-bold text-ink", esPrimera ? "text-xl md:text-2xl" : "text-lg")}>{o.tarea}</h3>
              <p className={cn("mt-3 leading-[1.55] text-ink", esPrimera ? "max-w-3xl text-md" : "text-base")}>{o.beneficio}</p>
              {detalles.length > 0 && (
                <dl className={cn("mt-6 grid gap-5", esPrimera && "md:grid-cols-2 md:gap-14")}>
                  {detalles.map((d) => (
                    <div key={d.rotulo}>
                      <dt className="text-sm font-bold text-ink">{d.rotulo}</dt>
                      <dd className="mt-1 text-[15px] leading-[1.6] text-ink-70">{d.texto}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </li>
          )
        })}
      </ol>
    </PageSection>
  )
}
