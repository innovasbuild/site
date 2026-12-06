import type { Metadata } from "next"
import { EN_LIVE, hreflangFor, pathFor, type Locale } from "@/lib/i18n"

const siteName = "INNOV.AS"
const defaultImage = "/images/home-hero.png"
const ogLocale = { es: "es_419", en: "en_US" } as const

/**
 * Metadata de las páginas dinámicas del blog (hub y artículo). `key` es la ruta en español (/blog/<vertical>[/<slug>]);
 * pathFor y hreflangFor resuelven la gemela por forma.
 */
export function buildBlogMetadata(opts: {
  key: string
  locale: Locale
  title: string
  description: string
  image?: string
  noindex?: boolean
  type?: "website" | "article"
}): Metadata {
  const { key, locale, title, description, image = defaultImage, noindex, type = "website" } = opts
  const path = pathFor(key, locale)
  const languages = hreflangFor(key)
  const hidden = noindex || (locale === "en" && !EN_LIVE)
  return {
    title,
    description,
    alternates: { canonical: path, ...(languages ? { languages } : {}) },
    openGraph: {
      title,
      description,
      url: path,
      siteName,
      locale: ogLocale[locale],
      type,
      images: [{ url: image, ...(image === defaultImage ? { width: 1200, height: 630 } : {}), alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    ...(hidden ? { robots: { index: false, follow: false } } : {}),
  }
}
