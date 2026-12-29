import { test } from "node:test"
import assert from "node:assert/strict"
import { routes, INDUSTRIAS, esBlogDinamica, resolvePath, esPresentacionCuenta, urlPresentacionCuenta, CUENTAS_EN, pathFor, counterpart, publicPath, detectLocale, localeRedirect, hreflangFor, EN_LIVE, LOCALE_COOKIE } from "../lib/i18n.ts"

test("resolvePath: URLs públicas a ruta interna", () => {
  assert.deepEqual(resolvePath("/servicios"), { locale: "es", key: "/servicios" })
  assert.deepEqual(resolvePath("/"), { locale: "es", key: "/" })
  assert.deepEqual(resolvePath("/en/services"), { locale: "en", key: "/servicios" })
  assert.deepEqual(resolvePath("/en"), { locale: "en", key: "/" })
})

test("resolvePath: el informe de oportunidades y su página de generación", () => {
  assert.deepEqual(resolvePath("/informe"), { locale: "es", key: "/informe" })
  assert.deepEqual(resolvePath("/en/opportunity-report"), { locale: "en", key: "/informe" })
  assert.deepEqual(resolvePath("/informe/generar"), { locale: "es", key: "/informe/generar" })
  assert.deepEqual(resolvePath("/en/opportunity-report/generate"), { locale: "en", key: "/informe/generar" })
  assert.equal(counterpart("/informe", "en"), "/en/opportunity-report")
})

test("resolvePath tolera la barra final", () => {
  assert.deepEqual(resolvePath("/servicios/"), { locale: "es", key: "/servicios" })
  assert.deepEqual(resolvePath("/en/"), { locale: "en", key: "/" })
  assert.deepEqual(resolvePath("/en/services/"), { locale: "en", key: "/servicios" })
})

test("resolvePath redirige /es/... y /en/<slug español>", () => {
  assert.deepEqual(resolvePath("/es/servicios"), { redirect: "/servicios" })
  assert.deepEqual(resolvePath("/es"), { redirect: "/" })
  assert.deepEqual(resolvePath("/en/servicios"), { redirect: "/en/services" })
})

test("resolvePath no redirige /es/... a destinos desconocidos ni externos", () => {
  for (const p of ["/es//evil.com", "/es/\\evil.com", "/es/foo", "/es/cuentas/x", "/es/es/servicios", "/es/en/services"]) {
    assert.equal(resolvePath(p), null, p)
  }
  assert.deepEqual(resolvePath("/es/servicios/"), { redirect: "/servicios" })
})

test("resolvePath devuelve null para rutas desconocidas y /cuentas", () => {
  assert.equal(resolvePath("/foo"), null)
  assert.equal(resolvePath("/cuentas/lagomarsino"), null)
  assert.equal(resolvePath("/enfoque"), null)
})

test("pathFor y counterpart", () => {
  assert.equal(pathFor("/", "en"), "/en")
  assert.equal(pathFor("/servicios", "es"), "/servicios")
  assert.equal(counterpart("/central-ia", "en"), "/en/ai-central")
  assert.equal(counterpart("/en/contact", "es"), "/contacto")
  assert.equal(counterpart("/foo", "en"), "/en")
  assert.equal(counterpart("/en/foo", "es"), "/")
})

test("counterpart y publicPath siguen las rutas internas del prerender", () => {
  assert.equal(counterpart("/es/servicios", "en"), "/en/services")
  assert.equal(counterpart("/en/servicios", "es"), "/servicios")
  assert.equal(counterpart("/es", "en"), "/en")
  assert.equal(counterpart("/en", "es"), "/")
  assert.equal(publicPath("/es/servicios"), "/servicios")
  assert.equal(publicPath("/es"), "/")
  assert.equal(publicPath("/en/servicios"), "/en/services")
  assert.equal(publicPath("/servicios"), "/servicios")
  assert.equal(publicPath("/en/services"), "/en/services")
  assert.equal(publicPath("/cuentas/x"), "/cuentas/x")
})

test("cada ruta tiene es y en únicos, y en empieza con /en", () => {
  assert.equal(new Set(routes.map((r) => r.es)).size, routes.length)
  assert.equal(new Set(routes.map((r) => r.en)).size, routes.length)
  for (const r of routes) assert.ok(r.en.startsWith("/en"), r.en)
})

test("constantes", () => {
  assert.equal(typeof EN_LIVE, "boolean")
  assert.equal(LOCALE_COOKIE, "lang")
})

const BROWSER = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36"
const live = { enLive: true, userAgent: BROWSER }

test("detectLocale: cookie, Accept-Language y país", () => {
  assert.equal(detectLocale({ ...live, cookie: "en", acceptLanguage: "es" }), "en")
  assert.equal(detectLocale({ ...live, cookie: "es", acceptLanguage: "en-US" }), "es")
  assert.equal(detectLocale({ ...live, cookie: "fr", acceptLanguage: "es" }), "es")
  assert.equal(detectLocale({ ...live, acceptLanguage: "es-MX,en;q=0.5" }), "es")
  assert.equal(detectLocale({ ...live, acceptLanguage: "en-US" }), "en")
  assert.equal(detectLocale({ ...live, acceptLanguage: "pt-BR" }), "en")
  assert.equal(detectLocale({ ...live, acceptLanguage: "en;q=0.5,es;q=0.9" }), "es")
  assert.equal(detectLocale({ ...live, acceptLanguage: "*", country: "MX" }), "es")
  assert.equal(detectLocale({ ...live, country: "MX" }), "es")
  assert.equal(detectLocale({ ...live, country: "mx" }), "es")
  assert.equal(detectLocale({ ...live, country: "US" }), "en")
  assert.equal(detectLocale({ ...live }), "es")
})

test("detectLocale nunca redirige bots ni agentes", () => {
  for (const userAgent of ["Googlebot/2.1", "bingbot", "GPTBot/1.0", "ClaudeBot", "PerplexityBot", "OAI-SearchBot", "Applebot", "SomeCrawler"]) {
    assert.equal(detectLocale({ ...live, userAgent, acceptLanguage: "en-US" }), null, userAgent)
  }
  assert.equal(detectLocale({ ...live, accept: "text/markdown", acceptLanguage: "en-US" }), null)
  assert.equal(detectLocale({ ...live, accept: "text/html", acceptLanguage: "en-US", userAgent: "Mozilla/5.0" }), "en")
})

test("detectLocale no redirige a herramientas de Google, agentes -User ni clientes programáticos", () => {
  const uas = [
    "Mozilla/5.0 (compatible; Google-InspectionTool/1.0)", "GoogleOther", "Google-Site-Verification/1.0",
    "Mozilla/5.0 AppleWebKit/537.36 (compatible; Claude-User/1.0; +Claude-User@anthropic.com)",
    "Mozilla/5.0 (compatible; Perplexity-User/1.0)", "MistralAI-User/1.0",
    "Mozilla/5.0 Chrome-Lighthouse", "Mozilla/5.0 (Linux) Chrome/119 Google Page Speed Insights",
    "PageSpeed Insights", "curl/8.4.0", "Wget/1.21", "python-requests/2.31", "node", "undici",
    "node-fetch/1.0", "axios/1.6", "Go-http-client/2.0", "okhttp/4.12",
  ]
  for (const userAgent of uas) assert.equal(detectLocale({ ...live, userAgent, acceptLanguage: "en-US" }), null, userAgent)
})

test("detectLocale sin User-Agent (ausente o vacío) no redirige", () => {
  for (const userAgent of [undefined, null, "", "  "]) {
    assert.equal(detectLocale({ enLive: true, userAgent, acceptLanguage: "en-US" }), null, String(userAgent))
  }
})

test("detectLocale con enLive false siempre es es", () => {
  assert.equal(detectLocale({ enLive: false, userAgent: BROWSER, acceptLanguage: "en-US", country: "US" }), "es")
  assert.equal(detectLocale({ enLive: false, userAgent: BROWSER, cookie: "en" }), "es")
})

test("localeRedirect: sin EN_LIVE nunca redirige", () => {
  const input = { enLive: false, cookie: "en", acceptLanguage: "en-US" }
  assert.equal(localeRedirect("/servicios", input), null)
  assert.equal(localeRedirect("/en/services", { enLive: false, cookie: "es" }), null)
})

test("localeRedirect: con EN_LIVE redirige en ambos sentidos", () => {
  assert.equal(localeRedirect("/servicios", { enLive: true, acceptLanguage: "en-US", userAgent: BROWSER }), "/en/services")
  assert.equal(localeRedirect("/en/services", { enLive: true, cookie: "es", userAgent: BROWSER }), "/servicios")
})

test("localeRedirect: bots y mismo idioma no redirigen", () => {
  assert.equal(localeRedirect("/servicios", { enLive: true, acceptLanguage: "en-US", userAgent: "Googlebot/2.1" }), null)
  assert.equal(localeRedirect("/servicios", { enLive: true, acceptLanguage: "es-AR", userAgent: BROWSER }), null)
  assert.equal(localeRedirect("/foo", { enLive: true, acceptLanguage: "en-US", userAgent: BROWSER }), null)
})

test("localeRedirect: la espera del informe queda en el idioma que pidió el link del mail", () => {
  assert.equal(localeRedirect("/en/opportunity-report/generate", { enLive: true, cookie: "es", userAgent: BROWSER }), null)
  assert.equal(localeRedirect("/informe/generar", { enLive: true, acceptLanguage: "en-US", userAgent: BROWSER }), null)
  // El formulario sí sigue la preferencia del visitante.
  assert.equal(localeRedirect("/en/opportunity-report", { enLive: true, cookie: "es", userAgent: BROWSER }), "/informe")
})

test("hreflangFor: sin EN_LIVE no hay alternates; con EN_LIVE es/en/x-default (español)", () => {
  assert.equal(hreflangFor("/servicios", false), null)
  assert.deepEqual(hreflangFor("/servicios", true), {
    es: "/servicios",
    en: "/en/services",
    "x-default": "/servicios",
  })
  assert.deepEqual(hreflangFor("/", true), { es: "/", en: "/en", "x-default": "/" })
})

test("presentaciones por cuenta: resuelven en español, sin par ni redirección por idioma", () => {
  assert.deepEqual(resolvePath("/central-ia/presentacion/demo"), { locale: "es", key: "/central-ia/presentacion/demo" })
  assert.deepEqual(resolvePath("/central-ia/presentacion/iae-alumni/"), { locale: "es", key: "/central-ia/presentacion/iae-alumni" })
  assert.deepEqual(resolvePath("/es/central-ia/presentacion/demo"), { redirect: "/central-ia/presentacion/demo" })
  for (const p of ["/central-ia/presentacion/Demo", "/central-ia/presentacion/a/b", "/central-ia/presentacion/-x"]) {
    assert.equal(resolvePath(p), null, p)
  }
  assert.equal(esPresentacionCuenta("/central-ia/presentacion"), false)
  const ua = "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/605.1.15"
  assert.equal(localeRedirect("/central-ia/presentacion/demo", { acceptLanguage: "en-US", userAgent: ua, enLive: true }), null)
})

test("presentaciones por cuenta en inglés: se sirven desde la versión en inglés del sitio", () => {
  assert.ok(CUENTAS_EN.includes("cooke-hellas"))
  assert.deepEqual(resolvePath("/en/ai-central/overview/cooke-hellas"), { locale: "en", key: "/central-ia/presentacion/cooke-hellas" })
  assert.deepEqual(resolvePath("/central-ia/presentacion/cooke-hellas"), { redirect: "/en/ai-central/overview/cooke-hellas" })
  assert.deepEqual(resolvePath("/en/central-ia/presentacion/cooke-hellas"), { redirect: "/en/ai-central/overview/cooke-hellas" })
  assert.equal(publicPath("/en/central-ia/presentacion/cooke-hellas"), "/en/ai-central/overview/cooke-hellas")
  assert.equal(urlPresentacionCuenta("cooke-hellas"), "/en/ai-central/overview/cooke-hellas")
  assert.equal(urlPresentacionCuenta("southbay"), "/central-ia/presentacion/southbay")
  // Una cuenta en español pedida por la URL en inglés llega a la ruta interna en inglés, que responde 404.
  assert.deepEqual(resolvePath("/en/ai-central/overview/southbay"), { locale: "en", key: "/central-ia/presentacion/southbay" })
  const ua = "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/605.1.15"
  assert.equal(localeRedirect("/en/ai-central/overview/cooke-hellas", { acceptLanguage: "es-AR", userAgent: ua, enLive: true }), null)
})

test("páginas de cuenta de la plataforma: cualquier slug válido se sirve en los dos idiomas", () => {
  assert.deepEqual(resolvePath("/en/ai-central/overview/acme"), { locale: "en", key: "/central-ia/presentacion/acme" })
  assert.deepEqual(resolvePath("/en/ai-central/overview/acme/"), { locale: "en", key: "/central-ia/presentacion/acme" })
  assert.deepEqual(resolvePath("/en/ai-central/overview/cooke-hellas"), { locale: "en", key: "/central-ia/presentacion/cooke-hellas" })
  assert.deepEqual(resolvePath("/central-ia/presentacion/cooke-hellas"), { redirect: "/en/ai-central/overview/cooke-hellas" })
  assert.deepEqual(resolvePath("/central-ia/presentacion/acme"), { locale: "es", key: "/central-ia/presentacion/acme" })
  // La ruta interna en inglés redirige a la pública solo para las cuentas en archivo; el resto pasa.
  assert.deepEqual(resolvePath("/en/central-ia/presentacion/acme"), { locale: "en", key: "/central-ia/presentacion/acme" })
  for (const p of ["/en/ai-central/overview/Acme", "/en/ai-central/overview/a/b", "/en/ai-central/overview/-x", "/en/ai-central/overview//evil.com"]) {
    assert.equal(resolvePath(p), null, p)
  }
})

test("blog: /blog ↔ /en/blog en el mapa", () => {
  assert.equal(pathFor("/blog", "es"), "/blog")
  assert.equal(pathFor("/blog", "en"), "/en/blog")
  assert.deepEqual(resolvePath("/blog"), { locale: "es", key: "/blog" })
  assert.deepEqual(resolvePath("/en/blog"), { locale: "en", key: "/blog" })
  assert.equal(counterpart("/blog", "en"), "/en/blog")
  assert.equal(counterpart("/en/blog", "es"), "/blog")
  assert.deepEqual(hreflangFor("/blog", true), { es: "/blog", en: "/en/blog", "x-default": "/blog" })
})

test("blog: vertical y artículo se resuelven por forma, con slugs compartidos entre idiomas", () => {
  assert.deepEqual(resolvePath("/blog/seguros"), { locale: "es", key: "/blog/seguros" })
  assert.deepEqual(resolvePath("/blog/seguros/"), { locale: "es", key: "/blog/seguros" })
  assert.deepEqual(resolvePath("/en/blog/seguros"), { locale: "en", key: "/blog/seguros" })
  assert.deepEqual(resolvePath("/blog/agroindustria-granos/mi-articulo"), { locale: "es", key: "/blog/agroindustria-granos/mi-articulo" })
  assert.deepEqual(resolvePath("/en/blog/agroindustria-granos/mi-articulo"), { locale: "en", key: "/blog/agroindustria-granos/mi-articulo" })
  assert.deepEqual(resolvePath("/es/blog/seguros"), { redirect: "/blog/seguros" })
  assert.equal(pathFor("/blog/seguros/x", "en"), "/en/blog/seguros/x")
  assert.equal(pathFor("/blog/seguros/x", "es"), "/blog/seguros/x")
  assert.equal(counterpart("/blog/seguros/x", "en"), "/en/blog/seguros/x")
  assert.equal(counterpart("/en/blog/seguros", "es"), "/blog/seguros")
  assert.deepEqual(hreflangFor("/blog/seguros/x", true), {
    es: "/blog/seguros/x", en: "/en/blog/seguros/x", "x-default": "/blog/seguros/x",
  })
  for (const p of ["/blog/Seguros", "/blog/a/b/c", "/blog/-x", "/en/blog/a/b/c", "/en/blog//evil.com", "/blog//evil.com"]) {
    assert.equal(resolvePath(p), null, p)
  }
  assert.equal(esBlogDinamica("/blog"), false)
})

test("localeRedirect: una URL con vista previa (?vista) no redirige por idioma", () => {
  const input = { enLive: true, acceptLanguage: "en-US", userAgent: BROWSER }
  assert.equal(localeRedirect("/blog/x/y", { ...input, preview: true }), null)
  assert.equal(localeRedirect("/servicios", { ...input, preview: true }), null)
  assert.equal(localeRedirect("/servicios", input), "/en/services")
})

test("localeRedirect: desde otra página del sitio se respeta el idioma del link", () => {
  const input = { enLive: true, cookie: "es", userAgent: BROWSER }
  assert.equal(localeRedirect("/en/services", { ...input, interna: true }), null)
  assert.equal(localeRedirect("/en/services", { ...input, interna: false }), "/servicios")
})

test("rutaInternaDeAccion: un POST de server action a la URL pública se reescribe a la ruta interna", async () => {
  const { rutaInternaDeAccion } = await import("../lib/i18n.ts")
  assert.equal(rutaInternaDeAccion("POST", true, "/en/opportunity-report"), "/en/informe")
  assert.equal(rutaInternaDeAccion("POST", true, "/informe"), "/es/informe")
  assert.equal(rutaInternaDeAccion("POST", true, "/"), "/es")
  // Sin el header next-action, o sin ser POST, sigue de largo.
  assert.equal(rutaInternaDeAccion("POST", false, "/en/opportunity-report"), null)
  assert.equal(rutaInternaDeAccion("GET", true, "/en/opportunity-report"), null)
  // Rutas desconocidas, redirects y /cuentas no se reescriben.
  assert.equal(rutaInternaDeAccion("POST", true, "/foo"), null)
  assert.equal(rutaInternaDeAccion("POST", true, "/es/informe"), null)
  assert.equal(rutaInternaDeAccion("POST", true, "/cuentas/x"), null)
})

const IND = [{ es: "seguros", en: "insurance" }]

test("industrias: índice en el mapa", () => {
  assert.deepEqual(resolvePath("/industrias"), { locale: "es", key: "/industrias" })
  assert.deepEqual(resolvePath("/en/industries"), { locale: "en", key: "/industrias" })
})
test("industrias: slug traducido por idioma", () => {
  assert.deepEqual(resolvePath("/industrias/seguros", IND), { locale: "es", key: "/industrias/seguros" })
  assert.deepEqual(resolvePath("/en/industries/insurance", IND), { locale: "en", key: "/industrias/seguros" })
  assert.deepEqual(resolvePath("/en/industries/insurance/", IND), { locale: "en", key: "/industrias/seguros" })
  assert.equal(pathFor("/industrias/seguros", "en", IND), "/en/industries/insurance")
  assert.equal(pathFor("/industrias/seguros", "es", IND), "/industrias/seguros")
})
test("industrias: redirects y 404", () => {
  assert.deepEqual(resolvePath("/en/industrias/seguros", IND), { redirect: "/en/industries/insurance" })
  assert.deepEqual(resolvePath("/es/industrias/seguros", IND), { redirect: "/industrias/seguros" })
  assert.equal(resolvePath("/industrias/insurance", IND), null)
  assert.equal(resolvePath("/industries/insurance", IND), null)
  assert.equal(resolvePath("/en/industries/seguros", IND), null)
  assert.equal(resolvePath("/industrias/otra", IND), null)
  assert.equal(resolvePath("/en/industries/otra", IND), null)
})
test("industrias: gemela desde la URL pública y desde la ruta interna del prerender", () => {
  assert.equal(counterpart("/industrias/seguros", "en", IND), "/en/industries/insurance")
  assert.equal(counterpart("/en/industries/insurance", "es", IND), "/industrias/seguros")
  assert.equal(counterpart("/en/industrias/seguros", "es", IND), "/industrias/seguros")
  assert.equal(publicPath("/en/industrias/seguros", IND), "/en/industries/insurance")
})
test("industrias: slugs únicos y con forma válida", () => {
  const forma = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
  for (const lado of ["es", "en"]) {
    const slugs = INDUSTRIAS.map((i) => i[lado])
    assert.equal(new Set(slugs).size, slugs.length)
    for (const s of slugs) assert.match(s, forma)
  }
})
