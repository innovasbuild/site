import type { Metadata } from "next"
import { Hero } from "@/components/hero"
import { PageSection } from "@/components/page-section"
import { JsonLd } from "@/components/json-ld"
import { PostCard } from "@/components/blog/post-card"
import { FiltroVerticales } from "@/components/blog/filtro-verticales"
import { buildMetadata } from "@/lib/metadata"
import { fetchBlogIndex } from "@/lib/blog-remoto"
import { pathFor } from "@/lib/i18n"
import { blog } from "@/content/blog"
import { seo } from "@/content/seo"
import { lang } from "next/root-params"
import { localeOrNotFound } from "@/lib/locale"

export async function generateMetadata(): Promise<Metadata> {
  const locale = localeOrNotFound(await lang())
  return buildMetadata("/blog", locale)
}

export default async function BlogIndexPage() {
  const locale = localeOrNotFound(await lang())
  const { indice, articulo } = blog[locale]
  const posts = await fetchBlogIndex()
  const url = `https://innov.as${pathFor("/blog", locale)}`
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: indice.titulo,
    description: seo[locale]["/blog"].description,
    url,
    inLanguage: locale,
    publisher: { "@type": "Organization", name: "INNOV.AS", url: "https://innov.as" },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p[locale].titulo,
      datePublished: p.fecha,
      url: `https://innov.as${pathFor(`/blog/${p.vertical}/${p.slug}`, locale)}`,
    })),
  }
  return (
    <main>
      <JsonLd data={schema} />
      <Hero
        field="blocks"
        eyebrow={indice.titulo}
        posterTitle={indice.titulo}
        posterSize="sm"
        subhead={indice.bajada}
        ctaPrimary={{ label: articulo.ctaBoton, href: pathFor("/contacto", locale) }}
      />
      <PageSection kicker={{ index: "01", label: indice.titulo }} posterTitle={indice.titulo} width="lg">
        <div className="mt-8">
          <FiltroVerticales locale={locale} />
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
