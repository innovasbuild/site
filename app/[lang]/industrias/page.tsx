import type { Metadata } from "next"
import Link from "next/link"
import { lang } from "next/root-params"
import { Hero } from "@/components/hero"
import { JsonLd } from "@/components/json-ld"
import { PageSection } from "@/components/page-section"
import { industrias } from "@/content/industrias"
import { seo } from "@/content/seo"
import { enlaceQuiz } from "@/lib/enlace-quiz"
import { pathFor } from "@/lib/i18n"
import { breadcrumbSchema } from "@/lib/json-ld"
import { localeOrNotFound } from "@/lib/locale"
import { buildMetadata } from "@/lib/metadata"

const BASE = "https://innov.as"

export async function generateMetadata(): Promise<Metadata> {
  const locale = localeOrNotFound(await lang())
  return buildMetadata("/industrias", locale)
}

export default async function IndustriasIndexPage() {
  const locale = localeOrNotFound(await lang())
  const { ui, lista } = industrias[locale]
  const url = (key: string) => `${BASE}${pathFor(key, locale)}`
  const coleccion = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: ui.indice.titulo,
    description: seo[locale]["/industrias"].description,
    inLanguage: locale,
    url: url("/industrias"),
    hasPart: lista.map((p) => ({ "@type": "WebPage", name: p.nombre, url: url(`/industrias/${p.clave}`) })),
  }
  const migas = breadcrumbSchema([
    { name: ui.breadcrumbInicio, url: url("/") },
    { name: ui.indice.titulo, url: url("/industrias") },
  ])

  return (
    <main>
      <JsonLd data={coleccion} />
      <JsonLd data={migas} />
      <Hero
        field="blocks"
        eyebrow={ui.indice.eyebrow}
        posterTitle={ui.indice.titulo}
        posterSize="sm"
        subhead={ui.indice.bajada}
        ctaPrimary={{ label: ui.ctaDiagnostico, href: enlaceQuiz(locale, { origen: "industria" }) }}
      />
      {lista.length > 0 && (
        <PageSection kicker={{ index: "01", label: ui.indice.titulo }} posterTitle={ui.indice.seccion} width="lg">
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {lista.map((p) => (
              <Link
                key={p.clave}
                href={pathFor(`/industrias/${p.clave}`, locale)}
                className="group flex flex-col rounded border border-ink bg-paper-soft p-6 transition-transform hover:-translate-y-0.5"
              >
                <h3 className="font-display text-xl font-bold text-ink group-hover:underline">{p.nombre}</h3>
                <p className="mt-2 text-sm leading-[1.6] text-ink-70">{p.resumen}</p>
              </Link>
            ))}
          </div>
        </PageSection>
      )}
    </main>
  )
}
