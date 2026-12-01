"use client"

import { useEffect, useRef, useState } from "react"
import type { Demo, ParteDemo } from "@/content/cuentas/types"

/**
 * Consola de ejemplo: una pregunta por pestaña, que se escribe sola, y la respuesta del cerebro que llega por
 * partes. Arranca cuando entra en pantalla. Los botones de confirmación responden en el momento; nada sale.
 */
export function Consola({ sistema, rotulo, demos, colores }: { sistema: string; rotulo: string; demos: Demo[]; colores: string[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [tab, setTab] = useState(0)
  const [activa, setActiva] = useState(false)
  const [escrito, setEscrito] = useState(0)
  const [pensando, setPensando] = useState(false)
  const [mostradas, setMostradas] = useState(0)
  const [decision, setDecision] = useState<Record<number, "si" | "no">>({})
  const demo = demos[tab]

  useEffect(() => {
    const el = ref.current
    if (!el || !("IntersectionObserver" in window)) return setActiva(true)
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setActiva(true); io.disconnect() } }, { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!activa) return
    setDecision({})
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEscrito(demo.pregunta.length); setPensando(false); setMostradas(demo.respuesta.length)
      return
    }
    setEscrito(0); setPensando(false); setMostradas(0)
    const timers: ReturnType<typeof setTimeout>[] = []
    let t = 0
    for (let k = 1; k <= demo.pregunta.length; k++) timers.push(setTimeout(() => setEscrito(k), (t += 18)))
    timers.push(setTimeout(() => setPensando(true), (t += 350)))
    timers.push(setTimeout(() => setPensando(false), (t += 900)))
    demo.respuesta.forEach((_, k) => timers.push(setTimeout(() => setMostradas(k + 1), (t += k ? 480 : 0))))
    return () => timers.forEach(clearTimeout)
  }, [activa, tab, demo])

  const parte = (p: ParteDemo, k: number) => {
    if ("texto" in p) return <div key={k}>{p.texto}</div>
    if ("barras" in p)
      return (
        <div key={k} className="ch-barras">
          {p.barras.map((b) => (
            <div key={b.etiqueta} className="ch-bar">
              <span>{b.etiqueta}</span>
              <span className="t"><i style={{ width: `${Math.min(100, (b.valor / 110) * 100)}%`, background: b.lobulo !== undefined ? colores[b.lobulo] : undefined }} /></span>
              <b>{b.valor}%</b>
            </div>
          ))}
        </div>
      )
    if ("filas" in p)
      return (
        <div key={k} className="ch-filas">
          {p.filas.map(([a, b]) => <div key={a}>{a}<span>{b}</span></div>)}
        </div>
      )
    if ("archivo" in p) return <div key={k} className="ch-archivo">{p.archivo}</div>
    if ("acciones" in p) {
      const d = decision[k]
      if (d) return <div key={k} className={d === "si" ? "ch-ok" : "ch-no"}>{d === "si" ? p.acciones.hecho : p.acciones.descartado}</div>
      return (
        <div key={k} className="ch-acts">
          <button type="button" className="p" onClick={() => setDecision((x) => ({ ...x, [k]: "si" }))}>{p.acciones.si}</button>
          <button type="button" onClick={() => setDecision((x) => ({ ...x, [k]: "no" }))}>{p.acciones.no}</button>
        </div>
      )
    }
    return <div key={k} className="ch-fuente">{p.fuente}</div>
  }

  const listo = escrito >= demo.pregunta.length

  return (
    <div ref={ref} className="ch-consola" data-rv>
      <header>
        <div className="who"><i className="orb" />{sistema}</div>
        <span className="ch-tag">{rotulo}</span>
      </header>
      <div className="ch-tabs" role="tablist" aria-label={sistema}>
        {demos.map((d, i) => (
          <button key={d.pestana} type="button" role="tab" aria-selected={i === tab} onClick={() => { setActiva(true); setTab(i) }}>
            {d.pestana}
          </button>
        ))}
      </div>
      <div className="ch-chat" aria-live="polite">
        <div className="ch-msg u">{activa ? demo.pregunta.slice(0, escrito) : demo.pregunta}</div>
        {(pensando || mostradas > 0 || !activa) && listo && (
          <div className="ch-msg g">
            {pensando ? (
              <span className="ch-dots"><i /><i /><i /></span>
            ) : (
              (activa ? demo.respuesta.slice(0, mostradas) : demo.respuesta).map(parte)
            )}
          </div>
        )}
      </div>
    </div>
  )
}
