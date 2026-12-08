"use client"

import { useRef } from "react"
import { useInView } from "framer-motion"
import { cn } from "@/lib/utils"
import { PosterHeading } from "@/components/poster-heading"
import { servicios } from "@/content/servicios"
import { useLocale } from "@/components/locale-provider"

/** Cuánto sube cada escalón respecto del anterior, en escritorio. */
const ALTO = 3

/**
 * Los datos, en orden. En escritorio, cinco escalones que suben de izquierda a derecha, de la cabeza de alguien
 * al agente (el último en teal); al entrar en pantalla aparecen de a uno, una sola vez. En mobile, una lista
 * numerada. Debajo, qué pasa con los sistemas que ya tiene la empresa y el cierre.
 */
export function Datos() {
  const locale = useLocale()
  const { datos: c } = servicios[locale]
  const ref = useRef<HTMLOListElement>(null)
  const visto = useInView(ref, { once: true, amount: 0.3 })
  const on = visto
  const ultimo = c.escalones.length - 1

  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-20 md:py-28">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="font-mono text-[13px] tracking-[0.12em] text-teal uppercase">
              {c.kicker.index} · {c.kicker.label}
            </p>
            <div className="mt-3">
              <PosterHeading size="sm" accent={c.posterAccent}>{c.posterTitle}</PosterHeading>
            </div>
          </div>
          <p className="max-w-xl text-[17px] leading-[1.6] text-ink-70 lg:justify-self-end">{c.intro}</p>
        </div>

        <ol ref={ref} role="list" className="mt-14 border-t border-ink lg:grid lg:grid-cols-5 lg:border-t-0">
          {c.escalones.map((e, i) => {
            const agente = i === ultimo
            return (
              <li
                key={e.nombre}
                className={cn(
                  "grid grid-cols-[2.5rem_1fr] gap-4 border-b border-line py-5 transition-[opacity,transform] duration-700 ease-[var(--ease-out-quint)]",
                  "motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
                  "lg:mt-[var(--alto)] lg:block lg:border-t-2 lg:border-b-0 lg:border-l lg:border-l-line lg:bg-paper-soft lg:px-5 lg:pt-5 lg:pb-8",
                  agente ? "lg:border-t-teal" : "lg:border-t-ink",
                  on ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                )}
                style={{
                  ["--alto" as string]: `${(ultimo - i) * ALTO}rem`,
                  transitionDelay: `${i * 140}ms`,
                }}
              >
                <span aria-hidden className={cn("font-mono text-[13px] tracking-[0.12em] tabular-nums", agente ? "text-teal" : "text-ink-40")}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="lg:mt-3">
                  <p className={cn("text-[18px] leading-[1.3] font-semibold", agente ? "text-teal" : "text-ink")}>{e.nombre}</p>
                  <p className="mt-1 text-[15px] leading-[1.55] text-ink-70 lg:mt-2">{e.ejemplo}</p>
                </div>
              </li>
            )
          })}
        </ol>

        <div className="mt-16 grid gap-6 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <h3 className="text-[20px] leading-[1.3] font-semibold text-ink">{c.sistemasTitulo}</h3>
          <dl className="border-t border-ink">
            {c.sistemas.map((s) => (
              <div key={s.accion} className="grid gap-1 border-b border-line py-5 md:grid-cols-[11rem_1fr] md:gap-6">
                <dt className="text-[17px] leading-[1.4] font-semibold text-ink">
                  {s.accion} <span aria-hidden className="font-mono text-teal">→</span>
                </dt>
                <dd className="text-[15px] leading-[1.55] text-ink-70">{s.texto}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="mt-12 max-w-3xl text-[17px] leading-[1.6] text-ink">{c.cierre}</p>
      </div>
    </section>
  )
}
