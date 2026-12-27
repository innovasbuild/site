// Lectura de páginas de cuenta desde la plataforma (server a server). Nunca tira: ante
// cualquier problema devuelve null y el llamador decide (hoy, caer a los archivos).
// Sin alias "@/" ni next/*, para que node --test lo cargue directo.
import type { PresentacionCuenta } from "../content/cuentas/types"
import { CONTRACT_VERSION, paginaCuentaSchema } from "./pagina-cuenta-schema.ts"
import { PLAN_CONTRACT_VERSION, planSchema, type PlanCuenta } from "./plan-schema.ts"

export { CONTRACT_VERSION, paginaCuentaSchema }

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/
const MAX_SLUG = 80
const REVALIDATE_SEGUNDOS = 60

/** Lo que publica la plataforma en una página de cuenta: la presentación (contrato 1) o el plan del quiz (contrato 2). */
export type PaginaRemota = { tipo: "presentacion"; p: PresentacionCuenta } | { tipo: "plan"; p: PlanCuenta }

type Opciones = { fetchImpl?: typeof fetch }

// Solo lee páginas publicadas (con caché de 60 s). Nunca loguea el secreto: solo el slug y datos propios.
export async function fetchPaginaCuentaRemota(slug: string, opts: Opciones = {}): Promise<PaginaRemota | null> {
  const base = process.env.ACCOUNT_PAGES_API_URL?.replace(/\/+$/, "")
  const tenant = process.env.ACCOUNT_PAGES_TENANT
  const secret = process.env.ACCOUNT_PAGES_READ_SECRET
  if (!base || !tenant || !secret) return null
  if (slug.length > MAX_SLUG || !SLUG.test(slug)) return null

  try {
    new URL(base)
  } catch {
    console.error("páginas de cuenta: ACCOUNT_PAGES_API_URL no es una URL válida")
    return null
  }

  const { fetchImpl = fetch } = opts
  const url = `${base}/api/public/account-pages/${encodeURIComponent(tenant)}/${encodeURIComponent(slug)}`
  const init = { headers: { Authorization: `Bearer ${secret}` }, next: { revalidate: REVALIDATE_SEGUNDOS } }

  try {
    const res = await fetchImpl(url, init)
    if (res.status === 404) return null
    if (res.status !== 200) {
      console.error(`páginas de cuenta: la plataforma respondió ${res.status} para "${slug}"`)
      return null
    }
    const body: unknown = await res.json()
    const { contractVersion, language, content } = (body ?? {}) as Record<string, unknown>
    if (contractVersion !== CONTRACT_VERSION && contractVersion !== PLAN_CONTRACT_VERSION) {
      console.error(`páginas de cuenta: contractVersion ${String(contractVersion)} no soportada para "${slug}"`)
      return null
    }
    const esPlan = contractVersion === PLAN_CONTRACT_VERSION
    const parsed = (esPlan ? planSchema : paginaCuentaSchema).safeParse(content)
    if (!parsed.success) {
      // Del plan solo el código: el mensaje de zod puede traer el valor recibido, y ahí van respuestas del quiz.
      const detalle = parsed.error.issues.map((i) => `${i.path.join(".")}: ${esPlan ? i.code : i.message}`).join("; ")
      console.error(`páginas de cuenta: el contenido de "${slug}" no valida (${detalle})`)
      return null
    }
    if (language !== parsed.data.idioma) {
      console.error(`páginas de cuenta: language no coincide con idioma para "${slug}"`)
      return null
    }
    return "tipo" in parsed.data ? { tipo: "plan", p: parsed.data } : { tipo: "presentacion", p: parsed.data }
  } catch (error) {
    // Solo el nombre del error: el mensaje de fetch puede traer la URL completa.
    console.error(`páginas de cuenta: falló la lectura de "${slug}" (${error instanceof Error ? error.name : "error"})`)
    return null
  }
}
