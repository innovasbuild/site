"use client"

import { ArrowList } from "@/components/arrow-list"
import { ArrowText } from "@/components/arrow"
import { contacto } from "@/content/contacto"
import { meetingsUrl } from "@/content/shared"
import { useLocale } from "@/components/locale-provider"
import { medir } from "@/lib/medicion"

/**
 * La charla de orientación, sobre la foto del hero de contacto: para qué es y el link a la agenda en una
 * pestaña nueva. El botón va en contorno porque el primario de la pantalla es el envío del formulario.
 */
export function OrientationCard() {
  const locale = useLocale()
  const { orientacion } = contacto[locale]
  return (
    <div className="border-t border-paper/20 pt-8">
      <p className="font-mono text-xs tracking-wider text-teal-dark uppercase">{`// ${orientacion.kicker}`}</p>
      <h2 className="mt-3 font-display text-2xl font-medium text-paper">{orientacion.title}</h2>
      <p className="mt-2 text-paper/80">{orientacion.lead}</p>
      <ArrowList items={orientacion.items} surface="dark" className="mt-5" />
      <a
        href={meetingsUrl}
        target="_blank"
        rel="noreferrer"
        onClick={() => medir("agenda_click", { method: "charla_orientacion" })}
        className="mt-8 inline-block rounded-full border border-paper px-7 py-3 text-base font-bold text-paper transition-colors hover:bg-paper hover:text-ink"
      >
        <ArrowText>{orientacion.cta}</ArrowText>
      </a>
    </div>
  )
}
