// Lógica pura del link del mail y de la espera del informe de oportunidades.
// Sin alias "@/" ni next/*, para que node --test la cargue directo. Nunca loguea el token.

import { locales, pathFor, type Locale } from "./i18n.ts"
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

/**
 * todo: GA4, HubSpot, Clarity y Apollo. solo-ga: el quiz, los planes y las presentaciones por cuenta (que suman HubSpot
 * con permitirHubspot). nada: la espera.
 */
export type NivelSeguimiento = "todo" | "solo-ga" | "nada"

/** La URL pública y la ruta interna de una página, en los dos idiomas. */
const formas = (key: string) => locales.flatMap((l) => [pathFor(key, l), `/${l}${key}`])

const PRESENTACION = "/central-ia/presentacion"

/**
 * Qué rutas no llevan todos los trackers. conSlug: lo que sigue al prefijo es la empresa y el código; publica es la
 * dirección que se informa en su lugar.
 */
export const REGLAS_SEGUIMIENTO = {
  nada: formas("/informe/generar"),
  soloGa: formas("/informe"),
  conSlug: locales.flatMap((l) =>
    [pathFor(PRESENTACION, l), `/${l}${PRESENTACION}`].map((p) => ({ prefijo: `${p}/`, publica: pathFor(PRESENTACION, l) })),
  ),
}
export type ReglasSeguimiento = typeof REGLAS_SEGUIMIENTO

// nivelSegun y puedeCorrer también corren en los scripts inline del layout (con toString), así hay una sola regla. Por
// eso solo pueden usar sus argumentos: nada del módulo ni de otros imports.
function nivelSegun(reglas: ReglasSeguimiento, pathname: string): NivelSeguimiento {
  const ruta = pathname.replace(/\/+$/, "")
  if (reglas.nada.includes(ruta)) return "nada"
  // Con la barra final sola (/central-ia/presentacion/) no hay empresa: es la presentación general.
  if (reglas.soloGa.includes(ruta) || reglas.conSlug.some((r) => ruta.startsWith(r.prefijo))) return "solo-ga"
  return "todo"
}

/** conHubspot: la página es una presentación por cuenta, no un plan. Por la ruta no se distinguen. */
export function puedeCorrer(tracker: string, nivel: NivelSeguimiento, conHubspot: boolean): boolean {
  return nivel === "todo" || (nivel === "solo-ga" && (tracker === "ga" || (tracker === "hs" && conHubspot)))
}

export function nivelSeguimiento(pathname: string): NivelSeguimiento {
  return nivelSegun(REGLAS_SEGUIMIENTO, pathname)
}

/**
 * Si en este documento ya corrió un tracker que la ruta no permite. Un script no se puede descargar: hay que recargar.
 * Un documento recién cargado solo corrió lo que su ruta permite, así que nunca se recarga dos veces.
 */
export function hayQueRecargar(pathname: string, hechos: Record<string, boolean>, conHubspot: boolean): boolean {
  const nivel = nivelSeguimiento(pathname)
  return Object.keys(hechos).some((tracker) => hechos[tracker] && !puedeCorrer(tracker, nivel, conHubspot))
}

export const GA_ID = "G-K7MEG32VYH"

/**
 * Registro de los trackers del layout, como JS para el primer script del head: el layout se prerenderiza y no conoce la
 * ruta, así que se decide en el navegador. Cada script se registra con su carga y corre en el acto si la ruta lo
 * permite, una sola vez por documento. components/seguimiento.tsx llama a cargar() o a recargar() al navegar.
 *
 * permitirHubspot: lo llama una presentación por cuenta (components/permitir-hubspot.tsx). Vale solo para esa dirección, y
 * da igual si llega antes o después de que se registre el script de HubSpot.
 *
 * click: GA4 manda sola una vista en cada cambio del historial, con la dirección anterior y la nueva completas, y no
 * hay forma de limpiarla desde el sitio. Por eso un link que entra o sale de una página restringida abre un documento
 * nuevo: next/link no toca los que tienen target, y "_top" es la misma pestaña.
 *
 * pageshow: al volver con el botón del navegador, la página puede salir de la caché con GA4 ya corriendo, que podría
 * mandar la dirección completa. Se recarga.
 *
 * recargar: apaga GA4 antes, para que al cerrarse el documento no mande la dirección de la página nueva sin limpiar.
 */
export const REGISTRO_SEGUIMIENTO = `window.__seguimiento = window.__seguimiento || (function () {
  var reglas = ${JSON.stringify(REGLAS_SEGUIMIENTO)};
  var nivelSegun = ${nivelSegun.toString()};
  var puedeCorrer = ${puedeCorrer.toString()};
  var nivel = function (ruta) { return nivelSegun(reglas, ruta); };
  var recargando = false;
  var rutaHubspot = null;
  var s = {
    hechos: {},
    cargas: {},
    nivel: nivel,
    registrar: function (nombre, carga) { s.cargas[nombre] = carga; s.correr(nombre); },
    conHubspot: function () { return rutaHubspot === location.pathname; },
    permitirHubspot: function () { rutaHubspot = location.pathname; s.correr('hs'); },
    correr: function (nombre) {
      if (recargando || s.hechos[nombre] || !s.cargas[nombre] || !puedeCorrer(nombre, nivel(location.pathname), s.conHubspot())) return;
      s.hechos[nombre] = true;
      s.cargas[nombre]();
    },
    cargar: function () { for (var nombre in s.cargas) s.correr(nombre); },
    recargar: function () {
      if (recargando) return;
      recargando = true;
      window['ga-disable-${GA_ID}'] = true;
      location.reload();
    }
  };
  window.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target || a.origin !== location.origin || a.pathname === location.pathname) return;
    if (nivel(a.pathname) !== 'todo' || nivel(location.pathname) !== 'todo') a.target = '_top';
  }, true);
  window.addEventListener('pageshow', function (e) {
    if (e.persisted && nivel(location.pathname) !== 'todo') s.recargar();
  });
  return s;
})();`
