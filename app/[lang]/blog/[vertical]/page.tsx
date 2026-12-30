import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Hero } from "@/components/hero"
import { JsonLd } from "@/components/json-ld"
import { PageSection } from "@/components/page-section"
import { PostCard } from "@/components/blog/post-card"
import { FiltroVerticales } from "@/components/blog/filtro-verticales"
import { buildBlogMetadata } from "@/lib/blog-metadata"
import { fetchBlogIndex } from "@/lib/blog-remoto"
import { isVertical } from "@/lib/blog-schema"
import { RUBRO_DE_VERTICAL, enlaceQuiz } from "@/lib/enlace-quiz"
import { pathFor } from "@/lib/i18n"
import { blog } from "@/content/blog"
import { industrias } from "@/content/industrias"
import { lang } from "next/root-params"
import { localeOrNotFound } from "@/lib/locale"

type Props = { params: Promise<{ vertical: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = localeOrNotFound(await lang())
  const { vertical } = await params
  if (!isVertical(vertical)) notFound()
  const { rotulo, meta } = blog[locale].verticales[vertical]
  return buildBlogMetadata({ key: `/blog/${vertical}`, locale, title: `${rotulo} | Blog | INNOV.AS`, description: meta })
}

export default async function BlogVerticalPage({ params }: Props) {
  const locale = localeOrNotFound(await lang())
  const { vertical } = await params
  if (!isVertical(vertical)) notFound()
  const { indice, articulo, verticales } = blog[locale]
  const posts = (await fetchBlogIndex()).filter((p) => p.vertical === vertical)
  // CollectionPage y no Article: sin este schema los crawlers clasifican el hub como artículo y le reclaman fechas.
  const fechas = posts.map((p) => p.fecha).sort()
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: verticales[vertical].rotulo,
    description: verticales[vertical].meta,
    inLanguage: locale,
    url: `https://innov.as${pathFor(`/blog/${vertical}`, locale)}`,
    isPartOf: { "@type": "Blog", name: "Blog | INNOV.AS", url: `https://innov.as${pathFor("/blog", locale)}` },
    ...(fechas.length > 0 ? { datePublished: fechas[0], dateModified: fechas[fechas.length - 1] } : {}),
  }
  const industria = industrias[locale].lista.find((i) => i.blog === vertical)
  return (
    <main>
      <JsonLd data={schema} />
      <Hero
        field="blocks"
        eyebrow={indice.titulo}
        posterTitle={verticales[vertical].rotulo}
        posterSize="sm"
        subhead={verticales[vertical].intro}
        ctaPrimary={{ label: articulo.ctaBoton, href: pathFor("/contacto", locale) }}
        ctaSecondary={{ label: articulo.ctaDiagnostico, href: enlaceQuiz(locale, { origen: "blog", rubro: RUBRO_DE_VERTICAL[vertical] }) }}
      />
      {industria ? (
        <p className="mx-auto mt-8 max-w-6xl px-6">
          <Link href={pathFor(`/industrias/${industria.clave}`, locale)} className="font-bold text-teal hover:underline">
            {industrias[locale].ui.verIndustria}
          </Link>
        </p>
      ) : null}
      <PageSection kicker={{ index: "01", label: verticales[vertical].rotulo }} posterTitle={indice.titulo} width="lg">
        <div className="mt-8">
          <FiltroVerticales locale={locale} activo={vertical} />
        </div>
        {posts.length === 0 ? (
          <p className="mt-10 text-ink-70">{indice.vacio}</p>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} locale={locale} />
            ))}
          </div>
        )}
      </PageSection>
    </main>
  )
}
