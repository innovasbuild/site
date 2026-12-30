"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { informe } from "@/content/informe"
import { useLocale } from "@/components/locale-provider"
import { pathFor } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { CADA_MS, PASOS, decidirEspera, vistaDelEstado } from "@/lib/informe-flujo"
import { arrancar, consultar } from "@/app/[lang]/informe/generar/acciones"

type Fase = "arrancando" | "esperando" | "cortado" | "listo" | "fallo" | "sin_link" | "link_usado" | "unavailable"

/**
 * Espera del plan, o del informe para quien lo pidió antes de que existiera el quiz: arranca el canje con la cookie
 * del link y consulta el estado cada 2 segundos. Los pasos siguen el estado real de la plataforma; el actual se
 * anima siempre (salvo con prefers-reduced-motion). A los 3 minutos avisa que llega por mail y a los 10 corta: deja
 * de consultar y de animar, y queda solo el aviso. Cuando está publicado, lo abre. Qué hacer en cada vuelta lo
 * decide decidirEspera (lib/informe-flujo).
 */
export function InformeGenerando() {
  const locale = useLocale()
  const t = informe[locale].generar
  const [fase, setFase] = useState<Fase>("arrancando")
  const [paso, setPaso] = useState(0)
  const [aviso, setAviso] = useState(false)
  const inicio = useRef<number | null>(null)
  const arrancado = useRef(false)
  const titulo = useRef<HTMLHeadingElement>(null)

  const empezar = useCallback(async () => {
    setFase("arrancando")
    try {
      const r = await arrancar()
      setFase(r.ok ? "esperando" : r.error)
    } catch {
      setFase("unavailable")
    }
  }, [])

  useEffect(() => {
    if (arrancado.current) return
    arrancado.current = true
    void empezar()
  }, [empezar])

  useEffect(() => {
    if (fase !== "esperando") return
    const desde = (inicio.current ??= Date.now())
    let vivo = true
    let siguiente: ReturnType<typeof setTimeout> | undefined

    // Aplica la decisión; true si hay que seguir consultando.
    const aplicar = (decision: ReturnType<typeof decidirEspera>): boolean => {
      if (decision.tipo === "listo") {
        setFase("listo")
        window.location.assign(decision.url)
        return false
      }
      if (decision.tipo === "fallo" || decision.tipo === "cortado") {
        setFase(decision.tipo)
        if (decision.tipo === "cortado") setAviso(true)
        return false
      }
      setAviso(decision.aviso)
      return true
    }

    const consultarYSeguir = async () => {
      // Sin polling infinito si la pestaña queda abierta.
      if (!aplicar(decidirEspera(Date.now() - desde, null))) return
      let estado = null
      try {
        estado = await consultar()
      } catch {
        // la red falló: se reintenta en la próxima vuelta
      }
      if (!vivo) return
      const vista = vistaDelEstado(estado)
      if (vista?.tipo === "esperando") setPaso((actual) => Math.max(actual, vista.paso))
      if (aplicar(decidirEspera(Date.now() - desde, vista))) siguiente = setTimeout(consultarYSeguir, CADA_MS)
    }
    void consultarYSeguir()

    return () => {
      vivo = false
      clearTimeout(siguiente)
    }
  }, [fase])

  // Los errores del link reemplazan el h1 después de arrancar(): el foco va ahí para que se lean.
  const sinPasos = fase === "sin_link" || fase === "link_usado"
  useEffect(() => {
    if (sinPasos) titulo.current?.focus()
  }, [sinPasos])

  const hechos = fase === "listo" ? PASOS.length : paso
  const animado = fase === "arrancando" || fase === "esperando"

  return (
    <section className="border-b border-line bg-paper">
      <div className="mx-auto max-w-2xl px-6 py-20">
        {sinPasos ? (
          <h1
            ref={titulo}
            tabIndex={-1}
            className="text-balance font-display text-3xl font-bold text-ink outline-none md:text-4xl"
          >
            {fase === "sin_link" ? t.errores.sinLink : t.errores.linkUsado.texto}
          </h1>
        ) : null}
        {fase === "link_usado" && (
          <p className="mt-6 text-lg">
            <a href={pathFor("/informe", locale)} className="font-medium text-teal underline hover:text-ink">
              {t.errores.linkUsado.link}
            </a>
          </p>
        )}
        {!sinPasos && (
          <>
            <p className="font-mono text-xs uppercase tracking-wider text-teal">{t.eyebrow}</p>
            <h1 className="mt-6 text-balance font-display text-4xl font-bold text-ink md:text-5xl">{t.title}</h1>
            <p className="mt-4 text-balance text-lg text-ink-70">{t.subhead}</p>

            <p className="mt-10 font-mono text-xs text-teal" aria-hidden>
              {`[${"▪".repeat(hechos)}${"░".repeat(PASOS.length - hechos)}] ${hechos}/${PASOS.length}`}
            </p>
            <ol className="mt-3 border-t border-ink">
              {PASOS.map((clave, i) => {
                const estado = i < hechos ? "hecho" : i === hechos && animado ? "actual" : "pendiente"
                return (
                  <li
                    key={clave}
                    aria-current={estado === "actual" ? "step" : undefined}
                    className="flex items-center gap-4 border-b border-line py-4"
                  >
                    <span
                      aria-hidden
                      className={cn("w-4 font-mono text-sm", estado === "pendiente" ? "text-ink-40" : "text-teal")}
                    >
                      {estado === "hecho" ? "✓" : estado === "actual" ? "→" : "·"}
                    </span>
                    <span
                      className={cn(
                        "flex-1",
                        estado === "pendiente" ? "text-ink-40" : "text-ink",
                        estado === "actual" && "font-medium"
                      )}
                    >
                      {t.pasos[clave]}
                      <span className="sr-only">{` (${t.estadoPaso[estado]})`}</span>
                    </span>
                    {estado === "actual" && animado && <Trabajando />}
                  </li>
                )
              })}
            </ol>
          </>
        )}

        <div role="status" aria-live="polite" className="mt-8">
          {fase === "listo" && <p className="rounded bg-teal/10 p-3 text-sm text-teal">{t.listo}</p>}
          {fase === "esperando" && (
            <p className="sr-only">{t.anuncioPaso(paso + 1, PASOS.length, t.pasos[PASOS[paso]])}</p>
          )}
          {(fase === "esperando" || fase === "cortado") && aviso && <p className="rounded bg-paper-soft p-3 text-sm text-ink">{t.avisoMail}</p>}
          {fase === "fallo" && (
            <p className="rounded bg-paper-soft p-3 text-sm text-ink">
              {t.errores.fallo.texto}{" "}
              <a href={pathFor("/contacto", locale)} className="font-medium text-teal underline hover:text-ink">
                {t.errores.fallo.link}
              </a>
            </p>
          )}
          {fase === "unavailable" && (
            <div className="rounded bg-danger/10 p-4 text-sm text-danger">
              <p>{t.errores.noDisponible}</p>
              <button
                type="button"
                onClick={() => void empezar()}
                className={cn(
                  "mt-3 rounded-full bg-teal px-6 py-2.5 text-sm font-bold text-on-brand transition-transform",
                  "hover:-translate-y-0.5 hover:shadow-teal"
                )}
              >
                {t.reintentar}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/** Puntos que viajan por un tramo, como en el esquema de continuidad: el paso actual nunca se ve quieto. */
function Trabajando() {
  return (
    <span aria-hidden className="relative block h-1.5 w-16 shrink-0 overflow-hidden">
      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line" />
      {[0, 0.6, 1.2].map((delay) => (
        <span
          key={delay}
          className="punto-fluye absolute top-0 size-1.5 rounded-full bg-teal"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
    </span>
  )
}
