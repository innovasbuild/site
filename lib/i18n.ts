/**
 * Idiomas, mapa de rutas ES↔EN y detección de idioma (la usa proxy.ts).
 * Sin imports a propósito: así los tests la cargan directo con node.
 */

export const locales = ["es", "en"] as const
export type Locale = (typeof locales)[number]

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

/** Mientras sea false no se redirige a nadie a /en y el inglés queda noindex. */
export const EN_LIVE = true

export const LOCALE_COOKIE = "lang"

/** `key` es la ruta interna en español sin prefijo; `es` y `en` son las URLs públicas. */
export const routes = [
  { key: "/", es: "/", en: "/en" },
  { key: "/servicios", es: "/servicios", en: "/en/services" },
  { key: "/central-ia", es: "/central-ia", en: "/en/ai-central" },
  { key: "/central-ia/presentacion", es: "/central-ia/presentacion", en: "/en/ai-central/overview" },
  { key: "/nosotros", es: "/nosotros", en: "/en/about" },
  { key: "/contacto", es: "/contacto", en: "/en/contact" },
  { key: "/proyectos", es: "/proyectos", en: "/en/projects" },
  { key: "/blog", es: "/blog", en: "/en/blog" },
  { key: "/industrias", es: "/industrias", en: "/en/industries" },
  { key: "/precios", es: "/precios", en: "/en/pricing" },
  { key: "/informe", es: "/informe", en: "/en/opportunity-report" },
  { key: "/informe/generar", es: "/informe/generar", en: "/en/opportunity-report/generate" },
  { key: "/privacidad", es: "/privacidad", en: "/en/privacy" },
  { key: "/terminos", es: "/terminos", en: "/en/terms" },
] as const satisfies readonly { key: string; es: string; en: string }[]

export type RouteKey = (typeof routes)[number]["key"]

/**
 * Páginas de industria (/industrias/<es>). El slug se traduce por idioma: la clave interna usa el slug español y la
 * URL en inglés el suyo. La lista se llena junto con el contenido; las funciones reciben la lista por parámetro
 * (por defecto INDUSTRIAS) para poder probarlas sin depender del contenido.
 */
export type Industria = { es: string; en: string }
export const INDUSTRIAS = [
  { es: "agroindustria", en: "agribusiness" },
  { es: "salud", en: "healthcare" },
  { es: "manufactura", en: "manufacturing" },
  { es: "seguros", en: "insurance" },
  { es: "credito-fintech", en: "lending-fintech" },
  { es: "logistica", en: "logistics" },
  { es: "construccion", en: "construction" },
  { es: "servicios-profesionales", en: "professional-services" },
  { es: "distribucion-mayorista", en: "wholesale-distribution" },
] as const satisfies readonly Industria[]
/** El slug español de una industria. */
export type ClaveIndustria = (typeof INDUSTRIAS)[number]["es"]

const PREFIJO_INDUSTRIA = "/industrias/"

/** Ruta interna /industrias/<es> con <es> en la lista. */
export function esIndustria(key: string, industrias: readonly Industria[] = INDUSTRIAS): boolean {
  return key.startsWith(PREFIJO_INDUSTRIA) && industrias.some((i) => i.es === key.slice(PREFIJO_INDUSTRIA.length))
}

export const SPANISH_COUNTRIES = [
  "AR", "BO", "CL", "CO", "CR", "CU", "DO", "EC", "ES", "GQ",
  "GT", "HN", "MX", "NI", "PA", "PE", "PR", "PY", "SV", "UY", "VE",
]

function stripTrailingSlash(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") || "/" : pathname
}

/** URL pública → ruta interna. null si no es una ruta conocida; { redirect } para /es/... y /en/<slug español>. */
export function resolvePath(
  pathname: string,
  industrias: readonly Industria[] = INDUSTRIAS,
): { locale: Locale; key: string } | { redirect: string } | null {
  const path = stripTrailingSlash(pathname)

  if (path === "/es") return { redirect: "/" }
  if (path.startsWith("/es/")) {
    // Solo se redirige a rutas españolas conocidas: evita redirects abiertos (//host) y 307 que terminan en 404.
    const rest = path.slice(3)
    const target = resolvePath(rest, industrias)
    return target && "key" in target && target.locale === "es" ? { redirect: rest } : null
  }

  const isEn = path === "/en" || path.startsWith("/en/")
  if (isEn) {
    // Cualquier slug válido: puede ser una cuenta en archivo o una página de la plataforma. Si la página no está en
    // inglés, la ruta responde 404.
    if (path.startsWith(PRESENTACION_EN)) {
      const key = `/central-ia/presentacion/${path.slice(PRESENTACION_EN.length)}`
      return esPresentacionCuenta(key) ? { locale: "en", key } : null
    }
    // Ruta interna de una presentación en inglés (la que ve el servidor): para las cuentas en archivo su URL pública
    // es la de /en/ai-central/overview; el idioma de las de la plataforma no se conoce acá, así que pasan.
    const interna = path.slice(3)
    if (esPresentacionCuenta(interna)) {
      const slug = interna.slice("/central-ia/presentacion/".length)
      return CUENTAS_EN.includes(slug) ? { redirect: PRESENTACION_EN + slug } : { locale: "en", key: interna }
    }
    const byEn = routes.find((r) => r.en === path)
    if (!byEn && path.startsWith("/en/industries/")) {
      const hallada = industrias.find((i) => i.en === path.slice("/en/industries/".length))
      return hallada ? { locale: "en", key: PREFIJO_INDUSTRIA + hallada.es } : null
    }
    if (!byEn && path.startsWith("/en/industrias/")) {
      const hallada = industrias.find((i) => i.es === path.slice("/en/industrias/".length))
      return hallada ? { redirect: `/en/industries/${hallada.en}` } : null
    }
    if (!byEn && esBlogDinamica(path.slice(3))) return { locale: "en", key: path.slice(3) }
    if (byEn) return { locale: "en", key: byEn.key }
    const bySpanishSlug = routes.find((r) => r.key !== "/" && "/en" + r.es === path)
    return bySpanishSlug ? { redirect: bySpanishSlug.en } : null
  }

  const byEs = routes.find((r) => r.es === path)
  if (byEs) return { locale: "es", key: byEs.key }
  if (esBlogDinamica(path)) return { locale: "es", key: path }
  if (esIndustria(path, industrias)) return { locale: "es", key: path }
  if (!esPresentacionCuenta(path)) return null
  const slug = path.slice("/central-ia/presentacion/".length)
  return CUENTAS_EN.includes(slug) ? { redirect: PRESENTACION_EN + slug } : { locale: "es", key: path }
}

const PRESENTACION_EN = "/en/ai-central/overview/"

/**
 * Presentaciones por cuenta escritas en inglés. Se sirven desde la versión en inglés del sitio, con su barra y su pie,
 * en /en/ai-central/overview/<slug>; la URL en español redirige ahí. Tiene que coincidir con las cuentas de
 * content/cuentas con idioma "en" (lo verifica tests/contenido.test.mjs).
 */
export const CUENTAS_EN: readonly string[] = ["cooke-hellas"]

/** URL pública de la presentación de una cuenta, según su idioma. */
export function urlPresentacionCuenta(slug: string): string {
  return CUENTAS_EN.includes(slug) ? PRESENTACION_EN + slug : `/central-ia/presentacion/${slug}`
}

/**
 * Presentaciones por cuenta (/central-ia/presentacion/<slug>): una sola versión, en el idioma de la cuenta. Las que
 * están en español viven bajo esta ruta; las que están en inglés, bajo /en/ai-central/overview/<slug> (CUENTAS_EN).
 * No tienen par en el otro idioma y nunca se redirigen por idioma.
 */
export function esPresentacionCuenta(path: string): boolean {
  return /^\/central-ia\/presentacion\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(path)
}

/**
 * Niveles dinámicos del blog: /blog/<vertical> y /blog/<vertical>/<slug>. Se resuelven por forma, como las
 * presentaciones por cuenta; que el vertical o el artículo existan lo decide la página (404 si no). A diferencia de
 * las presentaciones tienen par en los dos idiomas: los slugs son los mismos y solo cambia el prefijo /en.
 */
export function esBlogDinamica(path: string): boolean {
  return /^\/blog\/[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?$/.test(path)
}

/**
 * Ruta interna a la que se reescribe una server action. La acción es un POST a la URL pública de la página que la
 * llama (/en/opportunity-report); sin reescribirla cae fuera de app/[lang] y responde 404. null: sigue de largo.
 */
export function rutaInternaDeAccion(method: string, esAccion: boolean, pathname: string): string | null {
  if (method !== "POST" || !esAccion) return null
  const resolved = resolvePath(pathname)
  if (!resolved || !("key" in resolved)) return null
  return `/${resolved.locale}${resolved.key === "/" ? "" : resolved.key}`
}

export function pathFor(key: string, locale: Locale, industrias: readonly Industria[] = INDUSTRIAS): string {
  if (esIndustria(key, industrias)) {
    const es = key.slice(PREFIJO_INDUSTRIA.length)
    return locale === "en" ? `/en/industries/${industrias.find((i) => i.es === es)!.en}` : key
  }
  if (esBlogDinamica(key)) return locale === "en" ? `/en${key}` : key
  const route = routes.find((r) => r.key === key)
  if (!route) return locale === "en" ? "/en" : "/"
  return route[locale]
}

/** Par de una URL pública en el otro idioma; si no hay par, la home de ese idioma. */
export function counterpart(pathname: string, to: Locale, industrias: readonly Industria[] = INDUSTRIAS): string {
  const resolved = resolvePath(publicPath(pathname, industrias), industrias)
  return pathFor(resolved && "key" in resolved ? resolved.key : "/", to, industrias)
}

/**
 * Ruta interna (/es/servicios, /en/servicios, /es) → URL pública. Las páginas se prerenderizan bajo la ruta
 * interna, así que usePathname() en el servidor la devuelve; el cliente ve la pública. Esto las iguala.
 */
export function publicPath(pathname: string, industrias: readonly Industria[] = INDUSTRIAS): string {
  const resolved = resolvePath(pathname, industrias)
  return resolved && "redirect" in resolved ? resolved.redirect : pathname
}

const BOT_UA =
  /google|bingbot|gptbot|claudebot|claude-web|perplexitybot|oai-searchbot|chatgpt-user|applebot|duckduckbot|yandex|baiduspider|facebookexternalhit|linkedinbot|slurp|bot|crawler|spider|-user\b|inspectiontool|lighthouse|pagespeed|curl|wget|python-requests|undici|node-fetch|axios|go-http-client|okhttp|^node$/i

/** Idioma del rango Accept-Language de mayor q, o null si no hay ninguno utilizable. */
function fromAcceptLanguage(header: string | null | undefined): Locale | null {
  if (!header) return null
  let best: { tag: string; q: number } | null = null
  for (const part of header.split(",")) {
    const [range, ...params] = part.trim().split(";")
    const tag = range.trim().toLowerCase()
    if (!tag || tag === "*") continue
    let q = 1
    for (const param of params) {
      const [key, value] = param.trim().split("=")
      if (key?.trim().toLowerCase() === "q") {
        const parsed = Number.parseFloat(value)
        q = Number.isNaN(parsed) ? 0 : parsed
      }
    }
    if (q > 0 && (!best || q > best.q)) best = { tag, q }
  }
  if (!best) return null
  return best.tag.split("-")[0] === "es" ? "es" : "en"
}

/** Idioma al que redirigir en la home; null = no redirigir (bot o agente). */
export function detectLocale(input: {
  cookie?: string | null
  acceptLanguage?: string | null
  country?: string | null
  userAgent?: string | null
  accept?: string | null
  enLive?: boolean
}): Locale | null {
  // Sin User-Agent no es un navegador: es un cliente programático.
  if (!input.userAgent?.trim() || BOT_UA.test(input.userAgent)) return null
  if (input.accept && input.accept.toLowerCase().includes("text/markdown")) return null

  if (!(input.enLive ?? EN_LIVE)) return "es"

  if (input.cookie === "es" || input.cookie === "en") return input.cookie

  const fromHeader = fromAcceptLanguage(input.acceptLanguage)
  if (fromHeader) return fromHeader

  if (input.country) return SPANISH_COUNTRIES.includes(input.country.toUpperCase()) ? "es" : "en"
  return "es"
}

/** Destino del redirect por idioma (307) para una URL pública conocida, o null. Sin EN_LIVE no se redirige a nadie. */
export function localeRedirect(
  pathname: string,
  input: Parameters<typeof detectLocale>[0] & { preview?: boolean; interna?: boolean },
): string | null {
  // Con vista previa (?vista) no se redirige: el borrador puede existir solo en un idioma.
  // Desde otra página del sitio tampoco: el link ya va en el idioma que la persona está leyendo.
  if (input.preview || input.interna || !(input.enLive ?? EN_LIVE)) return null
  const resolved = resolvePath(pathname)
  if (!resolved || !("key" in resolved) || esPresentacionCuenta(resolved.key)) return null
  // La espera del informe queda en el idioma del pedido, el que trae el link del mail.
  if (resolved.key === "/informe/generar") return null
  const detected = detectLocale(input)
  return detected && detected !== resolved.locale ? counterpart(pathname, detected) : null
}

/** Alternates hreflang de una ruta (es, en, x-default → español); null mientras el inglés no esté publicado. */
export function hreflangFor(
  key: string,
  enLive: boolean = EN_LIVE,
): Record<string, string> | null {
  if (!enLive) return null
  return { es: pathFor(key, "es"), en: pathFor(key, "en"), "x-default": pathFor(key, "es") }
}
