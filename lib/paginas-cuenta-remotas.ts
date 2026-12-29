// Lectura de páginas de cuenta desde la plataforma (server a server). null es "esta página no existe" y termina en un
// 404 que queda en caché. Cualquier otra falla tira: así Next sigue sirviendo la última página buena y no guarda nada.
// Sin alias "@/" ni next/*, para que node --test lo cargue directo.
import { createHash } from "node:crypto"
import type { PresentacionCuenta } from "../content/cuentas/types"
import { CONTRACT_VERSION, paginaCuentaSchema } from "./pagina-cuenta-schema.ts"
import { PLAN_CONTRACT_VERSION, planSchema, type PlanCuenta } from "./plan-schema.ts"

export { CONTRACT_VERSION, paginaCuentaSchema }

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/
const MAX_SLUG = 80
const REVALIDATE_SEGUNDOS = 60
const TIMEOUT_MS = 8_000
const VARIABLES = ["ACCOUNT_PAGES_API_URL", "ACCOUNT_PAGES_TENANT", "ACCOUNT_PAGES_READ_SECRET"] as const

/** Lo que publica la plataforma en una página de cuenta: la presentación (contrato 1) o el plan del quiz (contrato 2). */
export type PaginaRemota = { tipo: "presentacion"; p: PresentacionCuenta } | { tipo: "plan"; p: PlanCuenta }

// El slug lleva el nombre de la empresa y, en un plan, el código que protege la página. En los errores va esta huella.
const huella = (slug: string) => createHash("sha256").update(slug).digest("hex").slice(0, 8)

type Opciones = { fetchImpl?: typeof fetch }

// Next escribe en los logs el error entero (mensaje, stack y causa). Por eso no lleva la causa original, que puede traer
// la URL completa, ni valores recibidos.
const error = (detalle: string) => new Error(`páginas de cuenta: ${detalle}`)

/**
 * La configuración, o null si no hay ninguna variable: es un entorno sin plataforma (desarrollo local, preview) y ahí
 * solo existen las páginas en archivo. Si falta una parte es un error, no un 404.
 */
function config() {
  const [url, tenant, secret] = VARIABLES.map((v) => process.env[v])
  if (!url && !tenant && !secret) return null
  if (!url || !tenant || !secret) throw error(`falta ${VARIABLES.filter((v) => !process.env[v]).join(", ")}`)
  if (!URL.canParse(url)) throw error("ACCOUNT_PAGES_API_URL no es una URL válida")
  return { base: url.replace(/\/+$/, ""), tenant, secret }
}

/**
 * Corta a los TIMEOUT_MS pase lo que pase con el fetch. No alcanza con AbortSignal.timeout: con next start, la señal a
 * veces no llegaba al pedido y la visita esperaba lo que tardara la plataforma.
 */
async function conLimite<T>(leer: (signal: AbortSignal) => Promise<T>): Promise<T> {
  const control = new AbortController()
  let reloj: ReturnType<typeof setTimeout> | undefined
  const limite = new Promise<never>((_, rechazar) => {
    reloj = setTimeout(() => {
      const tarde = new DOMException("tarde", "TimeoutError")
      rechazar(tarde)
      control.abort(tarde)
    }, TIMEOUT_MS)
  })
  try {
    return await Promise.race([leer(control.signal), limite])
  } finally {
    clearTimeout(reloj)
  }
}

// Solo lee páginas publicadas (con caché de 60 s).
export async function fetchPaginaCuentaRemota(slug: string, opts: Opciones = {}): Promise<PaginaRemota | null> {
  if (slug.length > MAX_SLUG || !SLUG.test(slug)) return null
  const cfg = config()
  if (!cfg) return null

  const { fetchImpl = fetch } = opts
  const url = `${cfg.base}/api/public/account-pages/${encodeURIComponent(cfg.tenant)}/${encodeURIComponent(slug)}`
  const init = {
    headers: { Authorization: `Bearer ${cfg.secret}` },
    next: { revalidate: REVALIDATE_SEGUNDOS },
  }

  let leido: { status: number; body: unknown }
  try {
    leido = await conLimite(async (signal) => {
      const res = await fetchImpl(url, { ...init, signal })
      return { status: res.status, body: res.status === 200 ? await res.json() : null }
    })
  } catch (e) {
    // Solo el nombre del error: el mensaje de fetch puede traer la URL completa.
    throw error(`falló la lectura de ${huella(slug)} (${e instanceof Error ? e.name : "error"})`)
  }
  const { status, body } = leido
  if (status === 404) return null
  if (status !== 200) throw error(`la plataforma respondió ${status} para ${huella(slug)}`)

  const { contractVersion, language, content } = (body ?? {}) as Record<string, unknown>
  if (contractVersion !== CONTRACT_VERSION && contractVersion !== PLAN_CONTRACT_VERSION) {
    throw error(`contractVersion ${String(contractVersion)} no soportada para ${huella(slug)}`)
  }
  const parsed = (contractVersion === PLAN_CONTRACT_VERSION ? planSchema : paginaCuentaSchema).safeParse(content)
  if (!parsed.success) {
    // Solo el código: el mensaje de zod puede traer el valor recibido (la empresa o respuestas del quiz).
    const detalle = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.code}`).join("; ")
    throw error(`el contenido de ${huella(slug)} no valida (${detalle})`)
  }
  if (language !== parsed.data.idioma) throw error(`language no coincide con idioma para ${huella(slug)}`)
  if (parsed.data.slug !== slug) throw error(`el contenido de ${huella(slug)} es de otra página`)
  return "tipo" in parsed.data ? { tipo: "plan", p: parsed.data } : { tipo: "presentacion", p: parsed.data }
}
