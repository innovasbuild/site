import { Arrow, ArrowText } from "@/components/arrow"
import { plan } from "@/content/plan"
import type { PlanCuenta } from "@/lib/plan-schema"
import { cn } from "@/lib/utils"

/** Un nombre largo, o con una palabra que no entra en el celular a escala póster, baja de escala. */
const esNombreLargo = (cuenta: string) => cuenta.length > 40 || cuenta.split(/\s+/).some((palabra) => palabra.length > 15)

/** De quién es el plan, en qué nivel está y por dónde empezar, con un link directo a la primera oportunidad. */
export function Portada({ p }: { p: PlanCuenta }) {
  const { portada, niveles } = plan[p.idioma]
  const nivel = niveles[p.portada.nivel]
  const rotulo = "font-mono text-xs uppercase tracking-wider text-ink-40"
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <p className="font-mono text-xs uppercase tracking-wider text-teal"><ArrowText>{portada.eyebrow}</ArrowText></p>
        <h1
          className={cn(
            "mt-6 font-display font-bold tracking-tight text-ink",
            esNombreLargo(p.cuenta) ? "text-2xl leading-[1.1] md:text-3xl md:leading-[1.1]" : "text-poster-sm leading-[1.05]",
          )}
        >
          {portada.titulo} <em className="text-teal">{p.cuenta}</em>
        </h1>
        {p.portada.queHace && <p className="mt-6 max-w-3xl font-display text-lg leading-snug text-ink md:text-xl">{p.portada.queHace}</p>}
        <p className="mt-6 max-w-2xl text-[17px] leading-[1.6] text-ink-70">{portada.bajada}</p>

        <div className="mt-12 grid gap-10 border-t border-ink pt-8 md:grid-cols-2 md:gap-14">
          <div>
            <p className={rotulo}>{portada.nivel}</p>
            <p className="mt-3 font-display text-2xl font-medium text-ink">{nivel.nombre}</p>
            <p className="mt-2 text-[17px] leading-[1.6] text-ink-70">{nivel.texto}</p>
          </div>
          <div className="border-t border-line pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-14">
            <p className={rotulo}>{portada.empieza}</p>
            <p className="mt-3 font-display text-xl font-medium text-ink">{p.oportunidades[0].tarea}</p>
            <a
              href="#primera"
              className="mt-3 inline-block py-2.5 text-base font-bold text-teal underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
            >
              {portada.verPrimera} <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
