// Contrato de un post del blog, en zod 3. Réplica del contrato v1 de la plataforma
// (agents-blog/lib/blog/contract.ts); mismas reglas, mismos nombres.
// Diferencia a propósito: la plataforma exige los dos idiomas al publicar, así que
// para el sitio un post publicado siempre trae `es` y `en`, y el esquema los requiere.
import { z } from "zod"

export const CONTRACT_VERSION = 1

export const VERTICALS = [
  "agroindustria-granos",
  "industria-manufacturera",
  "servicios-profesionales",
  "seguros",
  "distribucion-mayorista",
  "retail-alimenticio",
  "transversal",
] as const

export type Vertical = (typeof VERTICALS)[number]

export const isVertical = (v: unknown): v is Vertical => (VERTICALS as readonly unknown[]).includes(v)

const text = z.string()
const slug = z
  .string()
  .max(80)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "slug inválido")
const fecha = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "fecha inválida, usa YYYY-MM-DD")
const portada = z.strictObject({ url: text, alt_es: text, alt_en: text })
const resumen = z.strictObject({ titulo: text, descripcion: text })
// tituloSeo (opcional, adelantado al contrato de la plataforma): el <title> del post cuando el H1 no es lo que se
// busca. Sin él, el <title> es el titulo. Va primero en el sitio porque el esquema es estricto y lo rechazaría.
const idioma = z.strictObject({ titulo: text, tituloSeo: text.optional(), descripcion: text, cuerpo: text })

export const blogPostSchema = z.strictObject({
  slug,
  vertical: z.enum(VERTICALS),
  fecha,
  portada: portada.optional(),
  es: idioma,
  en: idioma,
})

// Borrador (preview con ?vista=): la plataforma permite un solo idioma, pero al menos uno.
export const blogDraftPostSchema = blogPostSchema
  .extend({ es: idioma.optional(), en: idioma.optional() })
  .refine((p) => p.es || p.en, { message: "se necesita al menos es o en" })

// Ítem del índice. `vertical` es string a propósito: un vertical que el sitio aún no
// conoce se filtra en la lectura en vez de invalidar todo el índice.
export const blogIndexItemSchema = z.strictObject({
  slug,
  vertical: z.string(),
  fecha,
  portada: portada.optional(),
  es: resumen,
  en: resumen,
})

export const blogIndexSchema = z.strictObject({ posts: z.array(blogIndexItemSchema) })

export type BlogPost = z.infer<typeof blogPostSchema>
export type BlogDraftPost = z.infer<typeof blogDraftPostSchema>
export type BlogIndexItem = Omit<z.infer<typeof blogIndexItemSchema>, "vertical"> & { vertical: Vertical }
