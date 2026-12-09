// Lógica pura del link del mail y de la espera del informe de oportunidades.
// Sin alias "@/" ni next/*, para que node --test la cargue directo. Nunca loguea el token.

import { pathFor, type Locale } from "./i18n.ts"
import type { EstadoInforme, PasoInforme } from "./informe-remoto.ts"

export const COOKIE_TOKEN = "informe_token"
export const COOKIE_ID = "informe_id"
export const TOKEN_MAX_AGE = 15 * 60
export const ID_MAX_AGE = 24 * 60 * 60

/** A los 3 minutos sin publicar la espera avisa que el informe llega por mail; a los 10 deja de consultar. */
export const AVISO_MAIL_MS = 3 * 60_000
export const CORTE_MS = 10 * 60_000
export const CADA_MS = 2_000

export const PASOS: readonly PasoInforme[] = ["reading_site", "identifying", "matching", "drafting", "validating"]

const TOKEN = /^[A-Za-z0-9_-]{43}$/
const PUBLIC_ID = /^[A-Za-z0-9_-]{22}$/

/** Solo "en" elige inglés; cualquier otro valor (o ninguno) cae en español. */
const idioma = (lang: string | null): Locale => (lang === "en" ? "en" : "es")

/**
 * Adónde manda el link del mail. Con un token de forma válida, la cookie que lo guarda y la espera; si no, el
 * formulario del idioma. No confirma nada: el canje lo hace la espera con una server action.
 */
export function destinoDelLink(token: string, lang: string | null): { cookie: string | null; location: string } {
  const locale = idioma(lang)
  if (typeof token !== "string" || !TOKEN.test(token)) return { cookie: null, location: pathFor("/informe", locale) }
  return {
    cookie: `${COOKIE_TOKEN}=${token}; Path=/; Max-Age=${TOKEN_MAX_AGE}; HttpOnly; Secure; SameSite=Lax`,
    location: pathFor("/informe/generar", locale),
  }
}

export type ResultadoArranque = { id: string } | { error: "sin_link" | "link_usado" | "unavailable" }

type Confirmar = (
  token: string,
) => Promise<{ ok: true; publicId: string } | { ok: false; error: "invalid_token" | "unavailable" }>

/**
 * Arranca (o retoma) el informe. El token manda: es un link recién abierto (la cookie se borra al canjearlo), y un id
 * viejo de otro pedido no lo tapa. Sin token, el id guardado se devuelve sin confirmar (recarga de la espera). El
 * canje es idempotente en la plataforma: unavailable se puede reintentar con el mismo token. invalid_token (token
 * inválido o vencido) es un link usado, salvo que ya haya un id.
 */
export async function arrancarInforme(deps: {
  token: string | null
  id: string | null
  confirmar: Confirmar
}): Promise<ResultadoArranque> {
  const id = deps.id && PUBLIC_ID.test(deps.id) ? deps.id : null
  if (!deps.token) return id ? { id } : { error: "sin_link" }
  const r = await deps.confirmar(deps.token)
  if (r.ok) return { id: r.publicId }
  if (r.error === "unavailable") return { error: "unavailable" }
  return id ? { id } : { error: "link_usado" }
}

export type VistaEstado = { tipo: "listo"; url: string } | { tipo: "fallo" } | { tipo: "esperando"; paso: number }

/**
 * Qué muestra la espera con el estado de la plataforma. published sin url no cuenta como listo. null: sin respuesta
 * útil, se sigue esperando con lo que ya se mostraba.
 */
export function vistaDelEstado(estado: EstadoInforme | null): VistaEstado | null {
  if (!estado) return null
  if (estado.status === "published" && estado.url) return { tipo: "listo", url: estado.url }
  if (estado.status === "failed") return { tipo: "fallo" }
  const paso = estado.step ? PASOS.indexOf(estado.step) : 0
  return { tipo: "esperando", paso: Math.max(0, paso) }
}

export type DecisionEspera = { tipo: "listo"; url: string } | { tipo: "fallo" } | { tipo: "cortado" } | { tipo: "esperando"; aviso: boolean }

/**
 * Qué hace la espera según el tiempo transcurrido y la última vista: listo y fallo mandan; desde los 10 minutos corta
 * (deja de consultar); antes sigue consultando, con el aviso de mail desde los 3 minutos.
 */
export function decidirEspera(transcurridoMs: number, vista: VistaEstado | null): DecisionEspera {
  if (vista?.tipo === "listo" || vista?.tipo === "fallo") return vista
  if (transcurridoMs >= CORTE_MS) return { tipo: "cortado" }
  return { tipo: "esperando", aviso: transcurridoMs >= AVISO_MAIL_MS }
}

/** Rutas públicas sin GA4, HubSpot ni otros trackers: la espera del informe, a la que se llega desde el link del mail. */
export const RUTAS_SIN_SEGUIMIENTO: readonly string[] = [pathFor("/informe/generar", "es"), pathFor("/informe/generar", "en")]

const sinBarraFinal = (pathname: string) => pathname.replace(/\/+$/, "")

export function conSeguimiento(pathname: string): boolean {
  return !RUTAS_SIN_SEGUIMIENTO.includes(sinBarraFinal(pathname))
}

/**
 * La misma condición que conSeguimiento, como expresión JS para los scripts inline del layout (que se prerenderiza y
 * no conoce la ruta). Lee location.pathname en el navegador.
 */
export const GUARDA_SEGUIMIENTO = `${JSON.stringify(RUTAS_SIN_SEGUIMIENTO)}.indexOf(location.pathname.replace(/\\/+$/, "")) < 0`

/**
 * Registro de los trackers del layout, como JS para el primer script del head. Cada script se registra con su carga
 * (registrar) y corre en el acto si la ruta del documento lo permite. La guarda mira la ruta una sola vez por
 * documento; si se entra por la espera y se sale con next/link, components/seguimiento.tsx llama a cargar() en la
 * nueva ruta. Cada carga corre una sola vez por documento.
 */
export const REGISTRO_SEGUIMIENTO = `window.__seguimiento = window.__seguimiento || {
  hechos: {},
  cargas: {},
  registrar: function (nombre, carga) { this.cargas[nombre] = carga; if (${GUARDA_SEGUIMIENTO}) this.correr(nombre); },
  correr: function (nombre) { if (this.hechos[nombre] || !this.cargas[nombre]) return; this.hechos[nombre] = true; this.cargas[nombre](); },
  cargar: function () { for (var nombre in this.cargas) this.correr(nombre); }
};`
