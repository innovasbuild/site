import type { Metadata } from "next"
import { ArrowText } from "@/components/arrow"
import { ArrowList } from "@/components/arrow-list"
import { HeroField } from "@/components/hero-field"
import { InformeForm } from "@/components/informe-form"
import { buildMetadata } from "@/lib/metadata"
import { informe } from "@/content/informe"
import { lang } from "next/root-params"
import { localeOrNotFound } from "@/lib/locale"

export async function generateMetadata(): Promise<Metadata> {
  const locale = localeOrNotFound(await lang())
  return buildMetadata("/informe", locale)
}

export default async function InformePage() {
  const locale = localeOrNotFound(await lang())
  const { hero, incluye, formTitle } = informe[locale]
  return (
    <main>
      <section className="relative overflow-hidden border-b border-line bg-paper">
        <HeroField pattern="signal" align="center" className="absolute inset-0 z-0 h-full w-full" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 py-20 text-center">
          <p className="font-mono text-xs uppercase tracking-wider text-teal"><ArrowText>{hero.eyebrow}</ArrowText></p>
          <h1 className="mt-6 text-balance font-display text-4xl font-bold text-ink md:text-5xl">{hero.title}</h1>
          <p className="mt-4 text-balance text-lg text-ink-70">{hero.subhead}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-16">
        <div>
          <h2 className="mb-8 font-display text-2xl font-bold text-ink">{formTitle}</h2>
          <InformeForm />
        </div>
        <div className="rounded border border-ink bg-paper p-8">
          <p className="font-mono text-xs uppercase tracking-wider text-teal">{`// ${incluye.kicker}`}</p>
          <h2 className="mt-4 text-balance font-display text-2xl font-bold text-ink">{incluye.title}</h2>
          <ArrowList items={incluye.items} className="mt-5" />
          <p className="mt-6 font-medium text-ink">{incluye.aclaracion}</p>
        </div>
      </section>
    </main>
  )
}
