import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowText } from "@/components/arrow"
import { CtaBanner } from "@/components/cta-banner"
import { JsonLd } from "@/components/json-ld"
import { Markdown } from "@/components/blog/markdown"
import { buildBlogMetadata } from "@/lib/blog-metadata"
import { formatearFecha } from "@/lib/blog-render"
import { fetchBlogPost } from "@/lib/blog-remoto"
import { isVertical, type BlogDraftPost } from "@/lib/blog-schema"
import { RUBRO_DE_VERTICAL, enlaceQuiz } from "@/lib/enlace-quiz"
import { pathFor, type Locale } from "@/lib/i18n"
import { blog } from "@/content/blog"
import { lang } from "next/root-params"
import { localeOrNotFound } from "@/lib/locale"

type Props = {
  params: Promise<{ vertical: string; slug: string }>
  searchParams: Promise<{ vista?: string | string[] }>
}

// ?vista=<token>: preview de un borrador. Solo se usa para pedírselo a la plataforma; no se loguea ni se reenvía.
const tokenVista = (v: string | string[] | undefined) => (typeof v === "string" && v !== "" ? v : undefined)

// Ruling S1: con vista, el vertical del path no tiene que coincidir (la plataforma arma la URL con el del borrador).
// Sin vista, un vertical distinto del post publicado es 404: hay una sola URL canónica.
async function cargar(vertical: string, slug: string, vista: string | undefined): Promise<BlogDraftPost> {
  if (!isVertical(vertical)) notFound()
  const post = vista ? await fetchBlogPost(slug, { vista }) : await fetchBlogPost(slug)
  if (!post || (!vista && post.vertical !== vertical)) notFound()
  return post
}

// Ruling S2: si falta el idioma que se está viendo, 404 para ese idioma.
function idiomaOrNotFound(post: BlogDraftPost, locale: Locale) {
  const texto = post[locale]
  if (!texto) notFound()
  return texto
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const locale = localeOrNotFound(await lang())
  const { vertical, slug } = await params
  const vista = tokenVista((await searchParams).vista)
  const post = await cargar(vertical, slug, vista)
  const { titulo, tituloSeo, descripcion } = idiomaOrNotFound(post, locale)
  return buildBlogMetadata({
    key: `/blog/${post.vertical}/${post.slug}`,
    locale,
    title: `${tituloSeo ?? titulo} | INNOV.AS`,
    description: descripcion,
    image: post.portada?.url,
    noindex: vista !== undefined,
    type: "article",
  })
}

export default async function BlogArticlePage({ params, searchParams }: Props) {
  const locale = localeOrNotFound(await lang())
  const { vertical, slug } = await params
  const vista = tokenVista((await searchParams).vista)
  const post = await cargar(vertical, slug, vista)
  const { titulo, descripcion, cuerpo } = idiomaOrNotFound(post, locale)
  const { articulo, verticales } = blog[locale]
  const alt = locale === "en" ? post.portada?.alt_en : post.portada?.alt_es
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: titulo,
    description: descripcion,
    datePublished: post.fecha,
    inLanguage: locale,
    ...(post.portada ? { image: post.portada.url } : {}),
    mainEntityOfPage: `https://innov.as${pathFor(`/blog/${post.vertical}/${post.slug}`, locale)}`,
    author: { "@type": "Organization", name: "INNOV.AS", url: "https://innov.as" },
    publisher: { "@type": "Organization", name: "INNOV.AS", url: "https://innov.as" },
  }
  return (
    <main>
      {vista === undefined && <JsonLd data={schema} />}
      <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <Link href={pathFor("/blog", locale)} className="font-mono text-xs uppercase tracking-wider text-teal hover:underline">
          <ArrowText>{articulo.volver}</ArrowText>
        </Link>
        <p className="mt-8 font-mono text-xs uppercase tracking-wider text-ink-40">
          <Link href={pathFor(`/blog/${post.vertical}`, locale)} className="text-teal hover:underline">
            {verticales[post.vertical].rotulo}
          </Link>{" "}
          · {articulo.publicado} <time dateTime={post.fecha}>{formatearFecha(post.fecha, locale)}</time>
        </p>
        <h1 className="mt-4 text-balance font-display text-4xl font-bold leading-tight text-ink md:text-5xl">{titulo}</h1>
        {post.portada && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.portada.url} alt={alt ?? ""} decoding="async" className="mt-10 w-full rounded border border-ink" />
        )}
        <div className="mt-6">
          <Markdown>{cuerpo}</Markdown>
        </div>
        <p className="mt-12 border-t border-line pt-6 text-ink-70">
          {articulo.plataforma}{" "}
          <Link href={pathFor("/central-ia", locale)} className="font-bold text-teal hover:underline">
            <ArrowText>{articulo.plataformaLink}</ArrowText>
          </Link>
        </p>
      </article>
      <CtaBanner
        title={articulo.ctaTitulo}
        note={articulo.ctaTexto}
        cta={{ label: articulo.ctaBoton, href: pathFor("/contacto", locale) }}
        secondary={{ label: articulo.ctaDiagnostico, href: enlaceQuiz(locale, { origen: "blog", rubro: RUBRO_DE_VERTICAL[post.vertical] }) }}
      />
    </main>
  )
}
