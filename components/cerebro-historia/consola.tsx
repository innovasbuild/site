"use client"

import { useEffect, useRef, useState } from "react"
import type { ParteDemo, PresentacionCuenta } from "@/content/cuentas/types"

type ConsolaCuenta = PresentacionCuenta["consola"]

/**
 * Consola de skills en marcha: una skill por pestaña. Arranca por su disparador, completa sus pasos de a uno, deja el
 * resultado listo para que una persona lo apruebe y muestra cuánto llevaba antes y cuánto lleva ahora. Arranca cuando
 * entra en pantalla. Los botones de confirmación responden en el momento; nada sale.
 */
export function Consola({ sistema, consola, colores }: { sistema: string; consola: ConsolaCuenta; colores: string[] }) {
  const { rotulo, rotulos, skills } = consola
  const ref = useRef<HTMLDivElement>(null)
  const [tab, setTab] = useState(0)
  const [activa, setActiva] = useState(false)
  const [pasos, setPasos] = useState(0)
  const [partes, setPartes] = useState(0)
  const [medido, setMedido] = useState(false)
  const [decision, setDecision] = useState<Record<number, "si" | "no">>({})
  const skill = skills[tab]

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
      setPasos(skill.pasos.length); setPartes(skill.resultado.length); setMedido(true)
      return
    }
    setPasos(0); setPartes(0); setMedido(false)
    const timers: ReturnType<typeof setTimeout>[] = []
    let t = 300
    skill.pasos.forEach((_, k) => timers.push(setTimeout(() => setPasos(k + 1), (t += 650))))
    skill.resultado.forEach((_, k) => timers.push(setTimeout(() => setPartes(k + 1), (t += k ? 420 : 500))))
    timers.push(setTimeout(() => setMedido(true), (t += 500)))
    return () => timers.forEach(clearTimeout)
  }, [activa, tab, skill])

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

  const n = activa ? pasos : skill.pasos.length
  const m = activa ? partes : skill.resultado.length
  const fin = !activa || medido

  return (
    <div ref={ref} className="ch-consola" data-rv>
      <header>
        <div className="who"><i className="orb" />{sistema}</div>
        <span className="ch-tag">{rotulo}</span>
      </header>
      <div className="ch-tabs" role="tablist" aria-label={sistema}>
        {skills.map((s, i) => (
          <button key={s.pestana} type="button" role="tab" aria-selected={i === tab} onClick={() => { setActiva(true); setTab(i) }}>
            {s.pestana}
          </button>
        ))}
      </div>
      <div className="ch-run" aria-live="polite">
        <div className="ch-run-head">
          <div>
            <h3>{skill.nombre}</h3>
            <p>{skill.disparador}</p>
          </div>
          <span className={fin ? "ch-estado ok" : "ch-estado"}>{fin ? rotulos.listo : rotulos.enMarcha}</span>
        </div>
        <ol className="ch-pasos">
          {skill.pasos.map((p, i) => (
            <li key={p} className={i < n ? "ok" : i === n ? "va" : undefined}>{p}</li>
          ))}
        </ol>
        {m > 0 && <div className="ch-resultado">{skill.resultado.slice(0, m).map(parte)}</div>}
        {fin && (
          <div className="ch-medida">
            <div><small>{rotulos.antes}</small><span>{skill.antes}</span></div>
            <div className="now"><small>{rotulos.ahora}</small><span>{skill.ahora}</span></div>
          </div>
        )}
      </div>
    </div>
  )
}
