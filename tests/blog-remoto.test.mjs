import { test, beforeEach, afterEach } from "node:test"
import assert from "node:assert/strict"
import { fetchBlogIndex, fetchBlogPost } from "../lib/blog-remoto.ts"
import { blogPostSchema, CONTRACT_VERSION, VERTICALS, isVertical } from "../lib/blog-schema.ts"

const SECRET = "secreto-de-lectura"
const VISTA = "token-de-vista"
const ENV = { BLOG_API_URL: "https://plataforma.test/", BLOG_TENANT: "innovas", BLOG_READ_SECRET: SECRET }
const guardado = {}
beforeEach(() => {
  for (const k of Object.keys(ENV)) {
    guardado[k] = process.env[k]
    process.env[k] = ENV[k]
  }
})
afterEach(() => {
  for (const k of Object.keys(ENV)) {
    if (guardado[k] === undefined) delete process.env[k]
    else process.env[k] = guardado[k]
  }
})

const post = (extra = {}) => ({
  slug: "primer-post",
  vertical: "seguros",
  fecha: "2026-12-01",
  portada: { url: "https://x.test/p.png", alt_es: "Portada", alt_en: "Cover" },
  es: { titulo: "Título", descripcion: "Descripción", cuerpo: "# Hola" },
  en: { titulo: "Title", descripcion: "Description", cuerpo: "# Hello" },
  ...extra,
})
const item = (extra = {}) => {
  const { es, en, ...resto } = post(extra)
  return { ...resto, es: { titulo: es.titulo, descripcion: es.descripcion }, en: { titulo: en.titulo, descripcion: en.descripcion } }
}
const respuesta = (status, body) => new Response(typeof body === "string" ? body : JSON.stringify(body), { status })
const falso = (res) => {
  const llamadas = []
  const fetchImpl = async (url, init) => {
    llamadas.push({ url, init })
    if (res instanceof Error) throw res
    return res
  }
  return { fetchImpl, llamadas }
}
const sinLog = (t) => t.mock.method(console, "error", () => {})

// --- esquema ---
test("esquema: contrato v1, verticales y post válido", () => {
  assert.equal(CONTRACT_VERSION, 1)
  assert.equal(VERTICALS.length, 7)
  assert.equal(isVertical("seguros"), true)
  assert.equal(isVertical("otra"), false)
  assert.equal(blogPostSchema.safeParse(post()).success, true)
})
test("esquema: acepta tituloSeo opcional por idioma, y sigue rechazando campos desconocidos", () => {
  const conSeo = post({ es: { titulo: "T", tituloSeo: "T buscable", descripcion: "D", cuerpo: "C" } })
  assert.equal(blogPostSchema.parse(conSeo).es.tituloSeo, "T buscable")
  assert.equal(blogPostSchema.parse(post()).es.tituloSeo, undefined)
  assert.throws(() => blogPostSchema.parse(post({ es: { titulo: "T", descripcion: "D", cuerpo: "C", otro: "x" } })))
})

test("esquema: exige es y en", () => {
  const { en, ...sinEn } = post()
  assert.equal(blogPostSchema.safeParse(sinEn).success, false)
})

// --- índice ---
test("índice: sin env devuelve [] y no llama a fetch", async () => {
  delete process.env.BLOG_READ_SECRET
  const { fetchImpl, llamadas } = falso(respuesta(200, { posts: [item()] }))
  assert.deepEqual(await fetchBlogIndex({ fetchImpl }), [])
  assert.equal(llamadas.length, 0)
})
test("índice: pide la URL, con Bearer y revalidate 60", async () => {
  const { fetchImpl, llamadas } = falso(respuesta(200, { posts: [item()] }))
  const lista = await fetchBlogIndex({ fetchImpl })
  assert.equal(lista.length, 1)
  assert.equal(llamadas[0].url, "https://plataforma.test/api/public/blog/innovas")
  assert.equal(llamadas[0].init.headers.Authorization, `Bearer ${SECRET}`)
  assert.deepEqual(llamadas[0].init.next, { revalidate: 60 })
})
test("índice: 500 devuelve [] sin tirar", async (t) => {
  sinLog(t)
  assert.deepEqual(await fetchBlogIndex({ fetchImpl: falso(respuesta(500, "x")).fetchImpl }), [])
})
test("índice: JSON inválido devuelve []", async (t) => {
  sinLog(t)
  assert.deepEqual(await fetchBlogIndex({ fetchImpl: falso(respuesta(200, "no es json")).fetchImpl }), [])
})
test("índice: forma inválida devuelve []", async (t) => {
  sinLog(t)
  assert.deepEqual(await fetchBlogIndex({ fetchImpl: falso(respuesta(200, { posts: [{ slug: "MAYUS" }] })).fetchImpl }), [])
  assert.deepEqual(await fetchBlogIndex({ fetchImpl: falso(respuesta(200, { otra: 1 })).fetchImpl }), [])
})
test("índice: fetch que tira devuelve [] y no loguea el secreto", async (t) => {
  const log = t.mock.method(console, "error", () => {})
  assert.deepEqual(await fetchBlogIndex({ fetchImpl: falso(new Error(`boom ${SECRET}`)).fetchImpl }), [])
  assert.equal(JSON.stringify(log.mock.calls).includes(SECRET), false)
})
test("índice: filtra verticales desconocidos", async () => {
  const { fetchImpl } = falso(respuesta(200, { posts: [item({ vertical: "inventada" }), item({ slug: "otro", vertical: "transversal" })] }))
  const lista = await fetchBlogIndex({ fetchImpl })
  assert.deepEqual(lista.map((p) => p.slug), ["otro"])
})

// --- detalle ---
test("post: devuelve el post y pide la URL con revalidate 60", async () => {
  const { fetchImpl, llamadas } = falso(respuesta(200, post()))
  assert.deepEqual(await fetchBlogPost("primer-post", { fetchImpl }), post())
  assert.equal(llamadas[0].url, "https://plataforma.test/api/public/blog/innovas/primer-post")
  assert.equal(llamadas[0].init.headers.Authorization, `Bearer ${SECRET}`)
  assert.deepEqual(llamadas[0].init.next, { revalidate: 60 })
  assert.equal(llamadas[0].init.cache, undefined)
})
test("post: sin env devuelve null", async () => {
  delete process.env.BLOG_API_URL
  const { fetchImpl, llamadas } = falso(respuesta(200, post()))
  assert.equal(await fetchBlogPost("primer-post", { fetchImpl }), null)
  assert.equal(llamadas.length, 0)
})
for (const slug of ["MAYUS", "a/../b", "a".repeat(81), ""]) {
  test(`post: slug inválido ${JSON.stringify(slug.slice(0, 12))} devuelve null sin llamar a fetch`, async () => {
    const { fetchImpl, llamadas } = falso(respuesta(200, post()))
    assert.equal(await fetchBlogPost(slug, { fetchImpl }), null)
    assert.equal(llamadas.length, 0)
  })
}
test("post: 404 y 500 devuelven null", async (t) => {
  sinLog(t)
  assert.equal(await fetchBlogPost("primer-post", { fetchImpl: falso(respuesta(404, "")).fetchImpl }), null)
  assert.equal(await fetchBlogPost("primer-post", { fetchImpl: falso(respuesta(500, "")).fetchImpl }), null)
})
test("post: JSON inválido o fuera de esquema devuelve null", async (t) => {
  sinLog(t)
  assert.equal(await fetchBlogPost("primer-post", { fetchImpl: falso(respuesta(200, "no json")).fetchImpl }), null)
  assert.equal(await fetchBlogPost("primer-post", { fetchImpl: falso(respuesta(200, post({ vertical: "x" }))).fetchImpl }), null)
})
test("post: con vista agrega ?vista= y usa no-store", async () => {
  const { fetchImpl, llamadas } = falso(respuesta(200, post()))
  assert.notEqual(await fetchBlogPost("primer-post", { vista: VISTA, fetchImpl }), null)
  assert.equal(llamadas[0].url, `https://plataforma.test/api/public/blog/innovas/primer-post?vista=${VISTA}`)
  assert.equal(llamadas[0].init.cache, "no-store")
  assert.equal(llamadas[0].init.next, undefined)
})
test("post: un fallo no loguea el token de vista ni el secreto", async (t) => {
  const log = t.mock.method(console, "error", () => {})
  const err = new Error(`fallo https://plataforma.test/x?vista=${VISTA} ${SECRET}`)
  assert.equal(await fetchBlogPost("primer-post", { vista: VISTA, fetchImpl: falso(err).fetchImpl }), null)
  const salida = JSON.stringify(log.mock.calls)
  assert.equal(salida.includes(VISTA) || salida.includes(SECRET), false)
})
test("post: borrador solo-es con vista devuelve el objeto; sin vista devuelve null", async (t) => {
  sinLog(t)
  const { en, ...soloEs } = post()
  const { fetchImpl } = falso(respuesta(200, soloEs))
  assert.deepEqual(await fetchBlogPost("primer-post", { vista: VISTA, fetchImpl }), soloEs)
  assert.equal(await fetchBlogPost("primer-post", { fetchImpl: falso(respuesta(200, soloEs)).fetchImpl }), null)
})
test("post: borrador sin es ni en se rechaza aun con vista", async (t) => {
  sinLog(t)
  const { es, en, ...sinIdiomas } = post()
  assert.equal(await fetchBlogPost("primer-post", { vista: VISTA, fetchImpl: falso(respuesta(200, sinIdiomas)).fetchImpl }), null)
})
