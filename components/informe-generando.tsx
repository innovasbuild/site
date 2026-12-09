"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { informe } from "@/content/informe"
import { useLocale } from "@/components/locale-provider"
import { cn } from "@/lib/utils"
import { AVISO_MAIL_MS, CADA_MS, CORTE_MS, PASOS, vistaDelEstado } from "@/lib/informe-flujo"
import { arrancar, consultar } from "@/app/[lang]/informe/generar/acciones"

type Fase = "arrancando" | "esperando" | "listo" | "fallo" | "sin_link" | "link_usado" | "unavailable"

/**
 * Espera del informe: arranca el canje con la cookie del link y consulta el estado cada 2 segundos. Los pasos siguen
 * el estado real de la plataforma; el actual se anima siempre (salvo con prefers-reduced-motion). A los 3 minutos
 * avisa que el informe llega por mail y a los 10 deja de consultar. Con el informe publicado, lo abre.
 */
export function InformeGenerando() {
  const locale = useLocale()
  const t = informe[locale].generar
  const [fase, setFase] = useState<Fase>("arrancando")
  const [paso, setPaso] = useState(0)
  const [aviso, setAviso] = useState(false)
  const inicio = useRef<number | null>(null)
  const arrancado = useRef(false)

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
    const avisoTimer = setTimeout(() => setAviso(true), Math.max(0, AVISO_MAIL_MS - (Date.now() - desde)))

    const consultarYSeguir = async () => {
      // Sin polling infinito si la pestaña queda abierta: el aviso del mail ya está en pantalla.
      if (Date.now() - desde >= CORTE_MS) return
      let estado = null
      try {
        estado = await consultar()
      } catch {
        // la red falló: se reintenta en la próxima vuelta
      }
      if (!vivo) return
      const vista = vistaDelEstado(estado)
      if (vista?.tipo === "listo") {
        setFase("listo")
        window.location.assign(vista.url)
        return
      }
      if (vista?.tipo === "fallo") {
        setFase("fallo")
        return
      }
      if (vista) setPaso((actual) => Math.max(actual, vista.paso))
      siguiente = setTimeout(consultarYSeguir, CADA_MS)
    }
    void consultarYSeguir()

    return () => {
      vivo = false
      clearTimeout(siguiente)
      clearTimeout(avisoTimer)
    }
  }, [fase])

  const sinPasos = fase === "sin_link" || fase === "link_usado"
  const hechos = fase === "listo" ? PASOS.length : paso
  const animado = fase === "arrancando" || fase === "esperando"

  return (
    <section className="border-b border-line bg-paper">
      <div className="mx-auto max-w-2xl px-6 py-20">
        <p className="font-mono text-xs uppercase tracking-wider text-teal">{t.eyebrow}</p>
        {sinPasos ? (
          <h1 className="mt-6 text-balance font-display text-3xl font-bold text-ink md:text-4xl">
            {fase === "sin_link" ? t.errores.sinLink : t.errores.linkUsado}
          </h1>
        ) : (
          <>
            <h1 className="mt-6 text-balance font-display text-4xl font-bold text-ink md:text-5xl">{t.title}</h1>
            <p className="mt-4 text-balance text-lg text-ink-70">{t.subhead}</p>

            <p className="mt-10 font-mono text-xs text-teal" aria-hidden>
              {`[${"▪".repeat(hechos)}${"░".repeat(PASOS.length - hechos)}] ${hechos}/${PASOS.length}`}
            </p>
            <ol className="mt-3 border-t border-ink">
              {PASOS.map((clave, i) => {
                const estado = i < hechos ? "hecho" : i === hechos && fase !== "fallo" ? "actual" : "pendiente"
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
          {fase === "esperando" && aviso && <p className="rounded bg-paper-soft p-3 text-sm text-ink">{t.avisoMail}</p>}
          {fase === "fallo" && <p className="rounded bg-paper-soft p-3 text-sm text-ink">{t.errores.fallo}</p>}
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
