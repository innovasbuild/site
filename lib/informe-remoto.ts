// Cliente server a server del informe de oportunidades (plataforma Central IA). Nunca tira:
// ante cualquier problema devuelve unavailable o null y el llamador decide.
// Sin alias "@/" ni next/*, para que node --test lo cargue directo.
// Nunca se loguea el secreto, el token ni el email: solo el estado o el nombre del error.

import type { ContactoValues } from "../content/informe/index.ts"
import { fichaDe } from "../content/quiz/index.ts"
import type { Locale } from "./i18n.ts"
import { completas, limpiarLink, QUIZ_VERSION, type Origen, type RespuestasCompletas } from "./quiz.ts"

export type PasoInforme = "reading_site" | "identifying" | "matching" | "drafting" | "validating"

export type PedidoInforme = {
  locale: "es" | "en"
  name: string
  email: string
  company: string
  website: string
  vertical: string
  size: string
  note?: string
}

/** El pedido del quiz. Sin el nivel: lo calcula la plataforma. */
export type PedidoPlan = {
  quizVersion: typeof QUIZ_VERSION
  locale: Locale
  name: string
  email: string
  company: string
  website: string
  answers: Omit<RespuestasCompletas, "rubroTexto" | "nota">
  verticalText?: string
  note?: string
  source?: Origen
  sourceCode?: string
}

export type ErrorSolicitud = "free_email" | "domain_mismatch" | "invalid" | "unavailable"

export type EstadoInforme = {
  status: "pending" | "working" | "published" | "failed"
  step: PasoInforme | null
  url: string | null
}

type Opciones = { fetchImpl?: typeof fetch }

const TOKEN = /^[A-Za-z0-9_-]{43}$/
const PUBLIC_ID = /^[A-Za-z0-9_-]{22}$/
const PASOS: readonly string[] = ["reading_site", "identifying", "matching", "drafting", "validating"]
const ESTADOS: readonly string[] = ["pending", "working", "published", "failed"]
const ERRORES_PEDIDO: readonly string[] = ["free_email", "domain_mismatch", "invalid"]
const TIMEOUT_MS = 15_000

// Base de las rutas del tenant, o null si falta configuración (sin tocar la red).
function config(): { base: string; secret: string } | null {
  const url = process.env.ACCOUNT_PAGES_API_URL?.replace(/\/+$/, "")
  const tenant = process.env.ACCOUNT_PAGES_TENANT
  const secret = process.env.OPPORTUNITY_REPORTS_WRITE_SECRET
  if (!url || !tenant || !secret) return null
  try {
    new URL(url)
  } catch {
    console.error("informe: ACCOUNT_PAGES_API_URL no es una URL válida")
    return null
  }
  return { base: `${url}/api/public/opportunity-reports/${encodeURIComponent(tenant)}`, secret }
}

// Devuelve el status y el cuerpo JSON (null si no se pudo leer); null si falló la llamada.
async function llamar(
  fetchImpl: typeof fetch,
  url: string,
  secret: string,
  que: string,
  cuerpo?: unknown,
): Promise<{ status: number; body: unknown } | null> {
  const headers: Record<string, string> = { Authorization: `Bearer ${secret}` }
  const init: RequestInit = { method: cuerpo === undefined ? "GET" : "POST", headers, cache: "no-store" }
  if (cuerpo !== undefined) {
    headers["Content-Type"] = "application/json"
    init.body = JSON.stringify(cuerpo)
  }
  init.signal = AbortSignal.timeout(TIMEOUT_MS)
  try {
    const res = await fetchImpl(url, init)
    let body: unknown = null
    try {
      body = await res.json()
    } catch {
      // cuerpo vacío o que no es JSON: el llamador decide por el status
    }
    return { status: res.status, body }
  } catch (error) {
    // Solo el nombre del error: el mensaje de fetch puede traer la URL completa.
    console.error(`informe: falló ${que} (${error instanceof Error ? error.name : "error"})`)
    return null
  }
}

const objeto = (v: unknown): Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : {}

type RespuestaSolicitud = { ok: true } | { ok: false; error: ErrorSolicitud }

/**
 * El cuerpo del pedido. Las respuestas y el link vienen del navegador y se validan de nuevo: null si falta una respuesta o
 * alguna no vale. Un link raro no frena el pedido. El contacto ya pasó por contactoFormSchema.
 */
export function armarPedido(r: unknown, c: ContactoValues, link: unknown, locale: Locale): PedidoPlan | null {
  const respuestas = completas(r, (rubro) => fichaDe(rubro, locale).oportunidades.map((o) => o.id))
  if (!respuestas) return null
  const { rubroTexto, nota, ...answers } = respuestas
  const { origen, codigo } = limpiarLink(link)
  return {
    quizVersion: QUIZ_VERSION,
    locale,
    name: c.nombre,
    email: c.email,
    company: c.empresa,
    website: c.web,
    answers,
    ...(rubroTexto ? { verticalText: rubroTexto } : {}),
    ...(nota ? { note: nota } : {}),
    ...(origen ? { source: origen } : {}),
    ...(codigo ? { sourceCode: codigo } : {}),
  }
}

export const solicitarInforme = (body: PedidoInforme, opts: Opciones = {}): Promise<RespuestaSolicitud> => solicitar(body, opts)

export const solicitarPlan = (body: PedidoPlan, opts: Opciones = {}): Promise<RespuestaSolicitud> => solicitar(body, opts)

async function solicitar(body: PedidoInforme | PedidoPlan, opts: Opciones): Promise<RespuestaSolicitud> {
  const cfg = config()
  if (!cfg) {
    // Sin nombres ni valores: solo que falta.
    console.error("informe: falta configuración")
    return { ok: false, error: "unavailable" }
  }
  const res = await llamar(opts.fetchImpl ?? fetch, cfg.base, cfg.secret, "el pedido", body)
  if (!res) return { ok: false, error: "unavailable" }
  if (res.status === 202) return { ok: true }
  if (res.status === 400) {
    const error = objeto(res.body).error
    if (typeof error === "string" && ERRORES_PEDIDO.includes(error)) return { ok: false, error: error as ErrorSolicitud }
  }
  console.error(`informe: la plataforma respondió ${res.status} al pedido`)
  return { ok: false, error: "unavailable" }
}

export async function confirmarInforme(
  token: string,
  opts: Opciones = {},
): Promise<{ ok: true; publicId: string } | { ok: false; error: "invalid_token" | "unavailable" }> {
  if (typeof token !== "string" || !TOKEN.test(token)) return { ok: false, error: "invalid_token" }
  const cfg = config()
  if (!cfg) return { ok: false, error: "unavailable" }
  const res = await llamar(opts.fetchImpl ?? fetch, `${cfg.base}/confirm`, cfg.secret, "la confirmación", { token })
  if (!res) return { ok: false, error: "unavailable" }
  if (res.status === 410) return { ok: false, error: "invalid_token" }
  if (res.status === 200) {
    const publicId = objeto(res.body).publicId
    if (typeof publicId === "string" && PUBLIC_ID.test(publicId)) return { ok: true, publicId }
  }
  console.error(`informe: la plataforma respondió ${res.status} a la confirmación`)
  return { ok: false, error: "unavailable" }
}

function urlPublica(v: unknown): string | null {
  if (typeof v !== "string") return null
  try {
    const { protocol } = new URL(v)
    return protocol === "https:" || protocol === "http:" ? v : null
  } catch {
    return null
  }
}

// null: pedido inexistente, de otra empresa, despublicado, sin configuración o respuesta que no valida.
export async function estadoInforme(publicId: string, opts: Opciones = {}): Promise<EstadoInforme | null> {
  if (typeof publicId !== "string" || !PUBLIC_ID.test(publicId)) return null
  const cfg = config()
  if (!cfg) return null
  const res = await llamar(opts.fetchImpl ?? fetch, `${cfg.base}/status/${publicId}`, cfg.secret, "el estado")
  if (!res) return null
  if (res.status !== 200) {
    if (res.status !== 404) console.error(`informe: la plataforma respondió ${res.status} al estado`)
    return null
  }
  const { status, step, url } = objeto(res.body)
  if (typeof status !== "string" || !ESTADOS.includes(status)) return null
  if (step !== null && (typeof step !== "string" || !PASOS.includes(step))) return null
  if (url !== null && urlPublica(url) === null) return null
  return { status, step, url } as EstadoInforme
}
