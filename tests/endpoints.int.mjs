// Tests de integración contra el sitio corriendo: BASE_URL=http://localhost:3300 pnpm test:endpoints
import { test } from "node:test"
import assert from "node:assert/strict"
import { quiz } from "../content/quiz/index.ts"

const base = process.env.BASE_URL ?? "http://localhost:3300"
const get = (path, accept) => fetch(`${base}${path}`, { headers: accept ? { Accept: accept } : {} })
const varyHasAccept = (res) => (res.headers.get("vary") ?? "").toLowerCase().split(/\s*,\s*/).includes("accept")

test("home con Accept: text/markdown responde Markdown con Vary: Accept", async () => {
  const res = await get("/", "text/markdown")
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type"), /^text\/markdown/)
  assert.ok(varyHasAccept(res), `Vary: ${res.headers.get("vary")}`)
  const body = await res.text()
  assert.match(body, /^# /)
  assert.ok(body.includes("https://innov.as/llms.txt"))
})

test("home con Accept: text/html sigue respondiendo HTML", async () => {
  const res = await get("/", "text/html")
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type"), /^text\/html/)
  assert.match(await res.text(), /<html/)
})

test("el título del home sale de content/seo/es.ts", async () => {
  const html = await (await get("/", "text/html")).text()
  assert.match(html, /<title>Implementar IA en tu empresa, con permisos \| Central IA<\/title>/)
  assert.match(html, /<meta property="og:title" content="Implementar IA en tu empresa, con permisos \| Central IA"/)
})

test("404 con Accept: text/markdown devuelve cuerpo Markdown", async () => {
  const res = await get("/__ruta-que-no-existe", "text/markdown")
  assert.equal(res.status, 404)
  assert.match(res.headers.get("content-type"), /^text\/markdown/)
  assert.ok(varyHasAccept(res))
  const body = await res.text()
  assert.ok(body.length >= 20)
  assert.ok(body.includes("https://innov.as/llms.txt"))
})

test("404 en HTML conserva el status 404 y la página de siempre", async () => {
  const res = await get("/__ruta-que-no-existe", "text/html")
  assert.equal(res.status, 404)
  assert.match(res.headers.get("content-type"), /^text\/html/)
})

test("páginas existentes no dan 404 al pedir Markdown", async () => {
  const res = await get("/central-ia", "text/markdown")
  assert.equal(res.status, 200)
})

test("Accept sin tipos soportados devuelve 406", async () => {
  const res = await get("/", "application/json")
  assert.equal(res.status, 406)
  assert.ok(varyHasAccept(res))
})

test("la navegación RSC de Next no se ve afectada", async () => {
  const res = await fetch(`${base}/central-ia`, { headers: { RSC: "1", Accept: "*/*" } })
  assert.equal(res.status, 200)
})

test("llms.txt y sitemap.xml se sirven igual", async () => {
  const llms = await get("/llms.txt", "text/markdown")
  assert.equal(llms.status, 200)
  assert.ok((await llms.text()).includes("## Cuándo usar INNOV.AS"))
  assert.equal((await get("/sitemap.xml")).status, 200)
})

test("el JSON-LD de Organization trae contactPoint y address", async () => {
  const html = await (await get("/", "text/html")).text()
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]))
  const org = blocks.find((b) => b["@type"] === "Organization")
  assert.ok(org, "hay un bloque Organization")
  assert.equal(org.contactPoint["@type"], "ContactPoint")
  assert.ok(org.contactPoint.email && org.contactPoint.contactType)
  assert.equal(org.address["@type"], "PostalAddress")
  assert.equal(org.address.addressCountry, "AR")
})

const manual = (path, headers = {}) => fetch(`${base}${path}`, { redirect: "manual", headers })
const BROWSER_UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36"
const BROWSER = { "User-Agent": BROWSER_UA }
const EN = { ...BROWSER, "Accept-Language": "en-US" }
const htmlLang = (html) => html.match(/<html[^>]*\slang="([^"]*)"/)?.[1]

test("/servicios responde 200 con lang es y /en/services con lang en", async () => {
  const es = await manual("/servicios")
  assert.equal(es.status, 200)
  assert.equal(htmlLang(await es.text()), "es")
  const en = await manual("/en/services", EN)
  assert.equal(en.status, 200)
  assert.equal(htmlLang(await en.text()), "en")
})

test("las URLs no canónicas redirigen con 308", async () => {
  const a = await manual("/es/servicios")
  assert.equal(a.status, 308)
  assert.equal(new URL(a.headers.get("location"), base).pathname, "/servicios")
  const b = await manual("/en/servicios")
  assert.equal(b.status, 308)
  assert.equal(new URL(b.headers.get("location"), base).pathname, "/en/services")
})

test("el 404 usa el layout de su idioma", async () => {
  const es = await manual("/foo")
  assert.equal(es.status, 404)
  assert.equal(htmlLang(await es.text()), "es")
  const en = await manual("/en/foo", EN)
  assert.equal(en.status, 404)
  assert.equal(htmlLang(await en.text()), "en")
})

test("404 en inglés con Accept: text/markdown devuelve Markdown", async () => {
  const res = await manual("/en/foo", { Accept: "text/markdown" })
  assert.equal(res.status, 404)
  assert.match(res.headers.get("content-type"), /^text\/markdown/)
})

test("/servicios con Accept-Language en-US redirige (307) a /en/services", async () => {
  const res = await manual("/servicios", EN)
  assert.equal(res.status, 307)
  assert.equal(new URL(res.headers.get("location"), base).pathname, "/en/services")
})

test("/servicios sin Accept-Language responde 200 en español", async () => {
  const res = await manual("/servicios")
  assert.equal(res.status, 200)
  assert.equal(htmlLang(await res.text()), "es")
})

test("un bot (Googlebot) nunca es redirigido", async () => {
  const res = await manual("/servicios", { ...EN, "User-Agent": "Googlebot/2.1 (+http://www.google.com/bot.html)" })
  assert.equal(res.status, 200)
  assert.equal(htmlLang(await res.text()), "es")
})

test("un agente que pide Markdown nunca es redirigido, aunque prefiera inglés", async () => {
  const res = await manual("/servicios", { ...EN, Accept: "text/markdown" })
  assert.ok(![307, 308].includes(res.status), `status ${res.status}`)
  assert.equal(res.headers.get("location"), null)
})

test("curl y fetch sin navegador no son redirigidos aunque prefieran inglés", async () => {
  for (const ua of ["curl/8.4.0", "node"]) {
    const res = await manual("/servicios", { "Accept-Language": "en-US", "User-Agent": ua })
    assert.equal(res.status, 200, ua)
  }
})

test("la cookie lang=es gana sobre Accept-Language en-US", async () => {
  const res = await manual("/servicios", { ...EN, Cookie: "lang=es" })
  assert.equal(res.status, 200)
})

test("/en/services con cookie lang=es redirige (307) a /servicios", async () => {
  const res = await manual("/en/services", { ...BROWSER, Cookie: "lang=es" })
  assert.equal(res.status, 307)
  assert.equal(new URL(res.headers.get("location"), base).pathname, "/servicios")
})

test("/cuentas/lagomarsino no redirige con Accept-Language en-US", async () => {
  const res = await manual("/cuentas/lagomarsino", EN)
  assert.ok(![307, 308].includes(res.status), `status ${res.status}`)
  assert.equal(res.headers.get("location"), null)
})

test("/en con Accept: text/markdown responde Markdown en inglés con AI Central", async () => {
  const res = await manual("/en", { Accept: "text/markdown" })
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type"), /^text\/markdown/)
  assert.ok((await res.text()).includes("AI Central"))
})

test("/servicios: canonical, alternates es/en/x-default, html lang=es e indexable", async () => {
  const html = await (await get("/servicios", "text/html")).text()
  assert.match(html, /<html lang="es"/)
  assert.match(html, /<link rel="canonical" href="https:\/\/innov\.as\/servicios"/)
  assert.match(html, /<link rel="alternate" hrefLang="en" href="https:\/\/innov\.as\/en\/services"/i)
  assert.match(html, /<link rel="alternate" hrefLang="x-default" href="https:\/\/innov\.as\/servicios"/i)
  assert.doesNotMatch(html, /name="robots" content="noindex/)
  assert.match(html, /property="og:locale" content="es_419"/)
})

test("/en/services: canonical propio, indexable y alternates", async () => {
  const html = await (await manual("/en/services", EN)).text()
  assert.match(html, /<html lang="en"/)
  assert.match(html, /<link rel="canonical" href="https:\/\/innov\.as\/en\/services"/)
  assert.match(html, /<link rel="alternate" hrefLang="es" href="https:\/\/innov\.as\/servicios"/i)
  assert.doesNotMatch(html, /name="robots" content="noindex/)
  assert.match(html, /property="og:locale" content="en_US"/)
})

test("/en: el JSON-LD usa el producto AI Central", async () => {
  const html = await (await manual("/en", EN)).text()
  assert.match(html, /"name":"AI Central"/)
  assert.doesNotMatch(html, /Central IA/)
})

test("sitemap.xml lista las URLs en ambos idiomas y deja afuera /precios", async () => {
  const xml = await (await get("/sitemap.xml")).text()
  assert.match(xml, /<loc>https:\/\/innov\.as\/servicios<\/loc>/)
  assert.match(xml, /<loc>https:\/\/innov\.as\/en\/services<\/loc>/)
  assert.doesNotMatch(xml, /precios|\/en\/pricing/)
})

const decodificar = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")

for (const path of ["/", "/servicios", "/en", "/en/services"]) {
  test(`${path}: cada respuesta del FAQPage está en el HTML visible`, async () => {
    const html = await (await get(path, "text/html")).text()
    const faqs = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
      .flatMap((m) => [JSON.parse(m[1])].flat())
      .filter((d) => d["@type"] === "FAQPage")
    assert.equal(faqs.length, 1, "falta el FAQPage")
    const visible = decodificar(html.replace(/<script\b[^>]*>.*?<\/script>/gs, ""))
    for (const q of faqs[0].mainEntity) {
      assert.ok(visible.includes(q.name), `pregunta ausente: ${q.name}`)
      assert.ok(visible.includes(q.acceptedAnswer.text), `respuesta ausente: ${q.name}`)
    }
  })
}

const REFERRER = /<meta name="referrer" content="strict-origin"/

test("las presentaciones por cuenta llevan la CSP que frena el diagnóstico de gtag; la general y el resto no", async () => {
  for (const path of ["/central-ia/presentacion/demo", "/en/ai-central/overview/cooke-hellas"]) {
    const res = await get(path, "text/html")
    assert.equal(res.status, 200, path)
    assert.match(res.headers.get("content-security-policy") ?? "", /connect-src 'self'/, path)
    assert.match(await res.text(), REFERRER, path)
  }
  for (const path of ["/central-ia/presentacion", "/en/ai-central/overview", "/informe", "/contacto", "/"]) {
    assert.equal((await get(path, "text/html")).headers.get("content-security-policy"), null, path)
  }
})

test("/informe y su par en inglés mandan solo el origen como referente", async () => {
  for (const path of ["/informe", "/en/opportunity-report"]) {
    assert.match(await (await get(path, "text/html")).text(), REFERRER, path)
  }
})

test("un link desde otra página del sitio no redirige por idioma; una visita de afuera sí", async () => {
  const pedir = (sitio) =>
    fetch(`${base}/servicios`, {
      redirect: "manual",
      headers: { Accept: "text/html", "Accept-Language": "en-US", "User-Agent": "Mozilla/5.0", ...sitio },
    })
  assert.equal((await pedir({ "Sec-Fetch-Site": "same-origin" })).status, 200)
  assert.equal((await pedir({ "Sec-Fetch-Site": "cross-site" })).status, 307)
  assert.equal((await pedir({})).status, 307)
})

const QUIZ = [["/informe", "es"], ["/en/opportunity-report", "en"]]

test("sin JavaScript nada viaja por la dirección: los forms del quiz son POST a la dirección limpia, aunque el link traiga parámetros", async () => {
  for (const [path] of QUIZ) {
    const html = await (await get(`${path}?rubro=salud&origen=linkedin&c=x9`, "text/html")).text()
    const forms = html.match(/<form [^>]*>/g) ?? []
    assert.ok(forms.length > 0, path)
    for (const form of forms) {
      assert.equal(form.match(/action="([^"]*)"/)?.[1], path)
      assert.match(form, /method="post"/i)
    }
  }
})

test("el quiz trae en el HTML la oferta, la primera pregunta y, sin JavaScript, el link a contacto", async () => {
  for (const [path, locale] of QUIZ) {
    const { oferta, preguntas, sinJs } = quiz[locale]
    const html = (await (await get(path, "text/html")).text()).replace(/<script\b[^>]*>.*?<\/script>/gs, "")
    const texto = decodificar(html.replace(/<[^>]+>/g, ""))
    const { titulo, opciones } = preguntas.rubro
    for (const t of [oferta.titulo, oferta.bajada, ...oferta.items, oferta.regalo, titulo, ...Object.values(opciones)]) {
      assert.ok(texto.includes(t), `${path}: falta "${t}"`)
    }
    const noscript = decodificar([...html.matchAll(/<noscript>(.*?)<\/noscript>/gs)].map((m) => m[1]).join(""))
    assert.ok(noscript.includes(sinJs.texto), path)
    assert.ok(noscript.includes(`href="${sinJs.href}"`) && noscript.includes(sinJs.link), path)
  }
})

test("un link al quiz desde afuera pasa al otro idioma con sus parámetros", async () => {
  const res = await manual("/informe?rubro=salud&origen=linkedin", { ...BROWSER, "Accept-Language": "en" })
  assert.equal(res.status, 307)
  const { pathname, search } = new URL(res.headers.get("location"), base)
  assert.equal(pathname + search, "/en/opportunity-report?rubro=salud&origen=linkedin")
})

test("las entradas al quiz llevan su origen y, si se conoce, el rubro, en los dos idiomas", async () => {
  const AGRO = "rubro=agroindustria-granos&amp;"
  for (const [es, en, query, veces] of [
    ["/", "/en", "origen=sitio", 1],
    ["/central-ia", "/en/ai-central", "origen=sitio", 1],
    ["/industrias", "/en/industries", "origen=industria", 1],
    ["/industrias/agroindustria", "/en/industries/agribusiness", `${AGRO}origen=industria`, 2],
    ["/industrias/salud", "/en/industries/healthcare", "rubro=salud&amp;origen=industria", 2],
    ["/industrias/manufactura", "/en/industries/manufacturing", "rubro=industria-manufacturera&amp;origen=industria", 2],
    ["/industrias/seguros", "/en/industries/insurance", "rubro=seguros&amp;origen=industria", 2],
    ["/industrias/credito-fintech", "/en/industries/lending-fintech", "rubro=credito-fintech&amp;origen=industria", 2],
    ["/industrias/logistica", "/en/industries/logistics", "rubro=logistica&amp;origen=industria", 2],
    ["/industrias/construccion", "/en/industries/construction", "rubro=construccion&amp;origen=industria", 2],
    ["/industrias/servicios-profesionales", "/en/industries/professional-services", "rubro=servicios-profesionales&amp;origen=industria", 2],
    ["/industrias/distribucion-mayorista", "/en/industries/wholesale-distribution", "rubro=distribucion-mayorista&amp;origen=industria", 2],
    ["/blog/agroindustria-granos", "/en/blog/agroindustria-granos", `${AGRO}origen=blog`, 1],
    ["/blog/transversal", "/en/blog/transversal", "origen=blog", 1],
  ]) {
    for (const [path, quizPath] of [[es, "/informe"], [en, "/en/opportunity-report"]]) {
      const html = await (await get(path, "text/html")).text()
      const links = [...html.matchAll(/<a [^>]*href="([^"]*)"/g)].map((m) => m[1]).filter((h) => h.startsWith(quizPath))
      assert.deepEqual(links, Array(veces).fill(`${quizPath}?${query}`), path)
    }
  }
})

test("las páginas de industria muestran la sección de datos, y sin datos la numeración se corre sola", async () => {
  const paginas = [
    ["/industrias/seguros", "/en/industries/insurance", 3, "06"],
    ["/industrias/credito-fintech", "/en/industries/lending-fintech", 3, "06"],
    ["/industrias/logistica", "/en/industries/logistics", 3, "06"],
    ["/industrias/construccion", "/en/industries/construction", 3, "06"],
    ["/industrias/servicios-profesionales", "/en/industries/professional-services", 3, "06"],
    ["/industrias/distribucion-mayorista", "/en/industries/wholesale-distribution", 3, "06"],
    ["/industrias/manufactura", "/en/industries/manufacturing", 3, "06"],
    ["/industrias/salud", "/en/industries/healthcare", 2, "06"],
    ["/industrias/agroindustria", "/en/industries/agribusiness", 0, "05"],
  ]
  for (const [es, en, figuras, ultima] of paginas) {
    for (const path of [es, en]) {
      const res = await get(path, "text/html")
      assert.equal(res.status, 200, path)
      const html = await res.text()
      assert.equal(html.match(/<figure[ >]/g)?.length ?? 0, figuras, path)
      // Los números de los rótulos de sección, "// 01" en adelante.
      const secciones = [...html.matchAll(/>\/\/ (?:<!-- -->)?(\d\d)</g)].map((m) => m[1])
      assert.equal(secciones.at(-1), ultima, path)
    }
  }
})
