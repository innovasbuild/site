import type { MetadataRoute } from "next"
import { fetchBlogIndex } from "@/lib/blog-remoto"
import { VERTICALS } from "@/lib/blog-schema"
import { fechaIso } from "@/lib/fecha"
import { EN_LIVE, INDUSTRIAS, hreflangFor, pathFor, routes } from "@/lib/i18n"

// El sitemap es un route handler cacheado por defecto: sin esto queda congelado en el build y los posts
// publicados después no aparecen hasta el próximo deploy. Se regenera cada 10 minutos.
export const revalidate = 600

const baseUrl = "https://innov.as"
const absolute = (languages: Record<string, string>) =>
  Object.fromEntries(Object.entries(languages).map(([lang, path]) => [lang, `${baseUrl}${path}`]))

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // /precios queda fuera mientras no esté publicada; la presentación de Central IA es material por link, sin indexar;
  // /informe/generar es la página del link del mail, noindex.
  const fuera: string[] = ["/precios", "/central-ia/presentacion", "/informe/generar"]
  const keys = routes.map((r) => r.key).filter((key) => !fuera.includes(key))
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

  // Una página por industria y por idioma; el índice /industrias ya entra con las estáticas.
  const paginasIndustria = INDUSTRIAS.flatMap((i) => locales.map((locale) => entry(`/industrias/${i.es}`, locale)))

  // Blog dinámico: un artículo por post y todos los hubs de vertical, tengan posts o no (son páginas
  // indexables y linkeadas desde /blog). fetchBlogIndex nunca tira (índice vacío si falta la config o la
  // plataforma no responde), así que el sitemap queda con las estáticas y los hubs.
  const posts = await fetchBlogIndex()
  const articulos = posts.flatMap((p) =>
    locales.map((locale) => entry(`/blog/${p.vertical}/${p.slug}`, locale, fechaIso(p.fecha))),
  )
  const ultimaPorVertical = new Map<string, string>()
  for (const p of posts) {
    const previa = ultimaPorVertical.get(p.vertical)
    if (!previa || p.fecha > previa) ultimaPorVertical.set(p.vertical, p.fecha)
  }
  const hubs = VERTICALS.flatMap((vertical) => {
    const fecha = ultimaPorVertical.get(vertical)
    return locales.map((locale) => entry(`/blog/${vertical}`, locale, fecha ? fechaIso(fecha) : undefined))
  })
  return [...estaticas, ...paginasIndustria, ...hubs, ...articulos]
}
