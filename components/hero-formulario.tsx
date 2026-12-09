import type { ReactNode } from "react"
import { ArrowText } from "@/components/arrow"
import { FotosRotan } from "@/components/fotos-rotan"
import { PosterHeading } from "@/components/poster-heading"
import type { Imagen } from "@/content/imagenes"

/**
 * Hero de las páginas con formulario (informe y contacto): una sola pantalla oscura sobre una foto de la familia
 * luz, con el mismo velo de tinta que /central-ia. A la izquierda el titular con acento lima y lo que la persona
 * se lleva; a la derecha el formulario en una tarjeta de papel con filete de tinta. Sube por detrás de la barra.
 */
export function HeroFormulario({
  eyebrow,
  title,
  accent,
  subhead,
  foto,
  aside,
  formTitle,
  children,
}: {
  eyebrow: string
  title: string
  /** Palabra o frase del titular que va en itálica lima. */
  accent?: string
  subhead: string
  foto: Imagen
  /** Contenido debajo de la bajada, sobre la foto: lo que incluye o la charla de orientación. */
  aside?: ReactNode
  formTitle: string
  /** El formulario. */
  children: ReactNode
}) {
  return (
    <section className="bajo-nav relative overflow-hidden border-b border-paper/10 bg-ink text-paper">
      <FotosRotan fotos={[foto]} />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/60 to-transparent" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pt-32 pb-16 md:px-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:items-center lg:gap-16 lg:px-20 lg:pt-40 lg:pb-24">
        <div>
          <p className="font-mono text-xs tracking-wider text-paper/70 uppercase">
            <ArrowText>{eyebrow}</ArrowText>
          </p>
          <div className="mt-6">
            <PosterHeading as="h1" size="sm" accent={accent} surface="foto" className="text-paper">
              {title}
            </PosterHeading>
          </div>
          <p className="mt-6 max-w-xl text-[18px] leading-[1.6] text-balance text-paper/80">{subhead}</p>
          {aside && <div className="mt-10 max-w-xl">{aside}</div>}
        </div>

        <div className="rounded-[16px] border border-ink bg-paper p-6 text-ink md:p-8">
          <h2 className="mb-6 font-display text-2xl font-bold text-ink">{formTitle}</h2>
          {children}
        </div>
      </div>
    </section>
  )
}
