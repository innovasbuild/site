// Lectura de posts del blog desde la plataforma (server a server). Nunca tira: ante
// cualquier problema devuelve [] (índice) o null (post) y el llamador decide.
// Sin alias "@/" ni next/*, para que node --test lo cargue directo.
import {
  blogDraftPostSchema,
  blogIndexSchema,
  blogPostSchema,
  isVertical,
  type BlogDraftPost,
  type BlogIndexItem,
  type BlogPost,
} from "./blog-schema.ts"

export type { BlogDraftPost, BlogIndexItem, BlogPost }

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/
const MAX_SLUG = 80
const REVALIDATE_SEGUNDOS = 60

type Opciones = { vista?: string; fetchImpl?: typeof fetch }

function configuracion(): { base: string; tenant: string; secret: string } | null {
  const base = process.env.BLOG_API_URL?.replace(/\/+$/, "")
  const tenant = process.env.BLOG_TENANT
  const secret = process.env.BLOG_READ_SECRET
  if (!base || !tenant || !secret) return null
  try {
    new URL(base)
  } catch {
    console.error("blog: BLOG_API_URL no es una URL válida")
    return null
  }
  return { base, tenant, secret }
}

// Nunca loguea el secreto ni el token de vista: solo datos propios y el nombre del error
// (el mensaje de fetch puede traer la URL completa, con el token de vista).
async function leer(url: string, secret: string, vista: boolean, fetchImpl: typeof fetch): Promise<unknown> {
  const init = {
    headers: { Authorization: `Bearer ${secret}` },
    ...(vista ? { cache: "no-store" as const } : { next: { revalidate: REVALIDATE_SEGUNDOS } }),
  }
  try {
    const res = await fetchImpl(url, init)
    if (res.status !== 200) {
      if (res.status !== 404) console.error(`blog: la plataforma respondió ${res.status}`)
      return null
    }
    return await res.json()
  } catch (error) {
    console.error(`blog: falló la lectura (${error instanceof Error ? error.name : "error"})`)
    return null
  }
}

export async function fetchBlogIndex(opts: Pick<Opciones, "fetchImpl"> = {}): Promise<BlogIndexItem[]> {
  const cfg = configuracion()
  if (!cfg) return []
  const url = `${cfg.base}/api/public/blog/${encodeURIComponent(cfg.tenant)}`
  const body = await leer(url, cfg.secret, false, opts.fetchImpl ?? fetch)
  if (body === null) return []
  const parsed = blogIndexSchema.safeParse(body)
  if (!parsed.success) {
    console.error("blog: el índice no valida contra el contrato")
    return []
  }
  return parsed.data.posts.flatMap((p) => (isVertical(p.vertical) ? [{ ...p, vertical: p.vertical }] : []))
}

// Sin vista: post publicado (es y en). Con vista: borrador, que puede tener un solo idioma.
export async function fetchBlogPost(slug: string, opts?: Omit<Opciones, "vista">): Promise<BlogPost | null>
export async function fetchBlogPost(slug: string, opts: Opciones & { vista: string }): Promise<BlogDraftPost | null>
export async function fetchBlogPost(slug: string, opts: Opciones = {}): Promise<BlogPost | BlogDraftPost | null> {
  const cfg = configuracion()
  if (!cfg) return null
  if (slug.length > MAX_SLUG || !SLUG.test(slug)) return null

  const { vista, fetchImpl = fetch } = opts
  const query = vista === undefined ? "" : `?${new URLSearchParams({ vista })}`
  const url = `${cfg.base}/api/public/blog/${encodeURIComponent(cfg.tenant)}/${encodeURIComponent(slug)}${query}`
  const body = await leer(url, cfg.secret, vista !== undefined, fetchImpl)
  if (body === null) return null
  const parsed = (vista === undefined ? blogPostSchema : blogDraftPostSchema).safeParse(body)
  if (!parsed.success) {
    console.error(`blog: el post "${slug}" no valida contra el contrato`)
    return null
  }
  return parsed.data
}
