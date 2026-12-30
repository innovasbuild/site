"use client"

import type { ReactNode, Ref } from "react"
import { ArrowText } from "@/components/arrow"
import { plan } from "@/content/plan"
import { fichaDe, quiz } from "@/content/quiz"
import type { Locale } from "@/lib/i18n"
import type { DimensionPlan } from "@/lib/plan-schema"
import { nivelDe, type Respuestas } from "@/lib/quiz"

/** En el orden del quiz. */
const DIMENSIONES: DimensionPlan[] = ["uso_ia", "criterio", "datos", "reglas"]

const rotulo = "font-mono text-xs tracking-wider uppercase"

interface ResultadoProps {
  respuestas: Respuestas
  locale: Locale
  /** El nivel, que recibe el foco al llegar. */
  tituloRef: Ref<HTMLHeadingElement>
  /** El contacto, debajo del resultado. */
  children?: ReactNode
}

/** El nivel, lo que respondió la persona, su industria y la primera oportunidad. Sin puntaje: no es una nota. */
export function Resultado({ respuestas, locale, tituloRef, children }: ResultadoProps) {
  const { resultado: c, fichas } = quiz[locale]
  const { niveles, empresa, portada } = plan[locale]
  const nivel = nivelDe(respuestas)
  const { rubro, tarea } = respuestas
  const ficha = rubro && fichaDe(rubro, locale)
  const oportunidad = ficha?.oportunidades.find((o) => o.id === tarea)
  // Al resultado se llega con todo respondido.
  if (!nivel || !rubro || !ficha || !oportunidad) return null

  return (
    <>
      <p className={`${rotulo} text-teal`}>
        <ArrowText>{c.eyebrow}</ArrowText>
      </p>
      <h1 ref={tituloRef} tabIndex={-1} className="mt-5 font-display text-poster-sm leading-[1.05] font-bold tracking-tight text-teal italic outline-none">
        {niveles[nivel.nivel].nombre}
      </h1>
      <p className="mt-5 max-w-3xl font-display text-lg leading-snug text-ink md:text-xl">{niveles[nivel.nivel].texto}</p>
      <p className="mt-4 text-base leading-[1.6] text-ink-70">{c.segun}</p>

      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <section className="border-t border-ink pt-6">
          <h2 className={`${rotulo} text-plum`}>{c.respuestas}</h2>
          <dl className="mt-4 border-b border-line">
            {DIMENSIONES.map((clave) => {
              const d = empresa.dimensiones[clave]
              return (
                <div key={clave} className="grid gap-x-6 gap-y-1 border-t border-line py-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-baseline">
                  <dt className="font-display text-md font-bold text-ink">{d.nombre}</dt>
                  <dd className="text-base leading-[1.5] text-plum">{d.respuestas[respuestas[clave]!]}</dd>
                </div>
              )
            })}
          </dl>
        </section>

        <div className="border-t border-ink pt-6">
          <section>
            <h2 className={`${rotulo} text-ink-40`}>{fichas[rubro] ? c.industria : c.sinFicha}</h2>
            <p className="mt-3 text-[17px] leading-[1.6] text-ink-70">{ficha.linea}</p>
          </section>
          <section className="mt-8 border-t border-line pt-6">
            <h2 className={`${rotulo} text-teal`}>{portada.empieza}</h2>
            <p className="mt-3 font-display text-xl leading-[1.2] font-bold text-ink">{oportunidad.tarea}</p>
            <p className="mt-3 text-[17px] leading-[1.6] text-ink-70">{oportunidad.resumen}</p>
          </section>
        </div>
      </div>

      {children}
    </>
  )
}
