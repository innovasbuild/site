// Lo que recibe GA4: la dirección limpia de las páginas restringidas y los eventos del sitio. Sin alias "@/" ni next/*,
// para que node --test lo cargue directo.

import { nivelSeguimiento, REGLAS_SEGUIMIENTO, type ReglasSeguimiento } from "./informe-flujo.ts"
import type { Origen, PreguntaId } from "./quiz.ts"

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

type PaginaLimpia = { page_location: string; page_title?: string }

// También corre en el script inline de GA4 (con toString): solo puede usar sus argumentos.
function limpiarSegun(reglas: ReglasSeguimiento, url: string): PaginaLimpia {
  const { origin, pathname } = new URL(url)
  const conSlug = reglas.conSlug.find((r) => pathname.startsWith(r.prefijo))
  return conSlug ? { page_location: origin + conSlug.publica, page_title: "Plan de IA" } : { page_location: origin + pathname }
}

/** La dirección sin parámetros ni fragmento. En un plan o una presentación por cuenta, sin la empresa ni el código. */
export function paginaLimpia(url: string): PaginaLimpia {
  return limpiarSegun(REGLAS_SEGUIMIENTO, url)
}

/**
 * Qué fijarle a GA4 al cargar un documento, como expresión JS para el script del layout. En las páginas normales, nada:
 * se miden con su dirección real y sus parámetros de campaña. El referente se limpia si es una página restringida.
 */
export const PAGINA_GA = `(function (reglas, limpiar, nivel) {
  var pagina = nivel(location.pathname) === 'todo' ? {} : limpiar(reglas, location.href);
  var referente = document.referrer && new URL(document.referrer);
  if (referente && referente.origin === location.origin && nivel(referente.pathname) !== 'todo') pagina.page_referrer = limpiar(reglas, referente.href).page_location;
  return pagina;
})(${JSON.stringify(REGLAS_SEGUIMIENTO)}, ${limpiarSegun.toString()}, window.__seguimiento.nivel)`

/**
 * Lo mismo al navegar sin cambiar de documento. En una página normal suelta lo fijado (undefined), y GA4 vuelve a leer
 * la dirección real.
 */
export function fijarPagina(url: string): void {
  const limpia = nivelSeguimiento(new URL(url).pathname) === "todo" ? {} : paginaLimpia(url)
  window.gtag?.("set", { page_location: undefined, page_title: undefined, ...limpia })
}

export type EventoQuiz =
  | "quiz_start"
  | "quiz_question_view"
  | "quiz_result_view"
  | "generate_lead"
  | "email_rejected"
  | "plan_view"
  | "agenda_click"

const PARAMS = ["question_id", "method", "origen"] as const

/** Manda un evento a GA4, solo con los parámetros de la lista. Sin gtag no hace nada y nunca rompe la página. */
export function medir(evento: EventoQuiz, params: { question_id?: string; method?: string; origen?: string } = {}): void {
  try {
    const limpios = Object.fromEntries(PARAMS.filter((k) => params[k] !== undefined).map((k) => [k, params[k]]))
    window.gtag?.("event", evento, limpios)
  } catch {
    // La medición es accesoria.
  }
}

/**
 * Los pasos del quiz para GA4: cada pantalla y el comienzo, una vez por visita. El comienzo es la primera respuesta de la
 * persona. retomar recibe el avance guardado en la pestaña, así al recargar no se repite lo que ya pasó. Nunca lleva una
 * respuesta.
 */
export function recorridoQuiz() {
  const vistas = new Set<PreguntaId | "resultado">()
  let empezado = false
  return {
    retomar(respondidas: PreguntaId[], pregunta: PreguntaId) {
      for (const id of [...respondidas, pregunta]) vistas.add(id)
      if (respondidas.length > 0) empezado = true
    },
    ver(pantalla: PreguntaId | "resultado") {
      if (vistas.has(pantalla)) return
      vistas.add(pantalla)
      if (pantalla === "resultado") medir("quiz_result_view")
      else medir("quiz_question_view", { question_id: pantalla })
    },
    responder(origen: Origen | null) {
      if (empezado) return
      empezado = true
      medir("quiz_start", { origen: origen ?? undefined })
    },
  }
}

/** Una visita a un plan. Al recargar o volver con el botón del navegador, esta pestaña ya la había contado. */
export function medirPlan(): void {
  const [carga] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[]
  if (carga?.type !== "reload" && carga?.type !== "back_forward") medir("plan_view")
}
