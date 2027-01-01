import Link from "next/link"
import { ArrowList } from "@/components/arrow-list"
import { PosterHeading } from "@/components/poster-heading"
import type { UiIndustrias } from "@/content/industrias"
import type { Cta } from "@/content/types"

/** Invita al quiz a mitad de página, con las oportunidades que el quiz evalúa en ese rubro. */
export function InvitacionQuiz({ textos, oportunidades, cta }: { textos: UiIndustrias["invitacion"]; oportunidades: string[]; cta: Cta }) {
  return (
    <section className="border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center md:gap-16">
        <div>
          <PosterHeading size="sm" accent={textos.acento}>{textos.titulo}</PosterHeading>
          <p className="mt-6 text-[17px] leading-[1.6] text-ink-70">{textos.texto}</p>
          <Link
            href={cta.href}
            className="mt-8 inline-block rounded-full bg-teal px-7 py-3 text-base font-bold text-on-brand transition-transform hover:-translate-y-0.5 hover:shadow-teal"
          >
            {cta.label}
          </Link>
        </div>
        <div className="border-t border-ink pt-6">
          <h3 className="font-mono text-xs tracking-wider text-teal uppercase">{textos.oportunidades}</h3>
          <ArrowList items={oportunidades} className="mt-5" />
        </div>
      </div>
    </section>
  )
}
