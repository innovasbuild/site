import type { MetadataRoute } from "next"
import { fetchBlogIndex } from "@/lib/blog-remoto"
import { fechaIso } from "@/lib/fecha"
import { EN_LIVE, hreflangFor, pathFor, routes } from "@/lib/i18n"

// El sitemap es un route handler cacheado por defecto: sin esto queda congelado en el build y los posts
// publicados después no aparecen hasta el próximo deploy. Se regenera cada 10 minutos.
export const revalidate = 600

const baseUrl = "https://innov.as"
const absolute = (languages: Record<string, string>) =>
  Object.fromEntries(Object.entries(languages).map(([lang, path]) => [lang, `${baseUrl}${path}`]))

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // /precios queda fuera mientras no esté publicada; la presentación de Central IA es material por link, sin indexar.
  const keys = routes.map((r) => r.key).filter((key) => key !== "/precios" && key !== "/central-ia/presentacion")
  const locales = EN_LIVE ? (["es", "en"] as const) : (["es"] as const)
  const entry = (key: string, locale: (typeof locales)[number], lastModified?: Date) => {
    const languages = hreflangFor(key)
    return {
      url: `${baseUrl}${pathFor(key, locale)}`,
      ...(lastModified ? { lastModified } : {}),
      ...(languages ? { alternates: { languages: absolute(languages) } } : {}),
    }
  }
  const estaticas = keys.flatMap((key) => locales.map((locale) => entry(key, locale, new Date())))

  // Blog dinámico: un artículo por post y un hub por vertical con al menos un post. fetchBlogIndex nunca tira
  // (índice vacío si falta la config o la plataforma no responde), así que el sitemap queda con las estáticas.
  const posts = await fetchBlogIndex()
  const articulos = posts.flatMap((p) =>
    locales.map((locale) => entry(`/blog/${p.vertical}/${p.slug}`, locale, fechaIso(p.fecha))),
  )
  const ultimaPorVertical = new Map<string, string>()
  for (const p of posts) {
    const previa = ultimaPorVertical.get(p.vertical)
    if (!previa || p.fecha > previa) ultimaPorVertical.set(p.vertical, p.fecha)
  }
  const hubs = [...ultimaPorVertical].flatMap(([vertical, fecha]) =>
    locales.map((locale) => entry(`/blog/${vertical}`, locale, fechaIso(fecha))),
  )
  return [...estaticas, ...hubs, ...articulos]
}
