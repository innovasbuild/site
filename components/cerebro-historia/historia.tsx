import type { CSSProperties } from "react"
import Link from "next/link"
import type { PresentacionCuenta } from "@/content/cuentas/types"
import type { ConfigMotor } from "@/components/cerebro-historia/motor"
import { CerebroHistoria } from "@/components/cerebro-historia/cerebro-historia"
import { Consola } from "@/components/cerebro-historia/consola"
import { Rico } from "@/components/cerebro-historia/rico"

/** Colores del cerebro sobre el fondo de la historia (tokens oscuros de la marca). */
const COLORES = { centro: "#5CC4B0", red: "#4FA89A", fondo: "#0E1112" }

/** Cuánto scroll ocupa cada escena fija, por momento. */
const VH_POR_DOLOR = 52
const VH_POR_MOMENTO = 104
const VH_POR_FASE = 105

const nombreNodo = (n: string | { nombre: string }) => (typeof n === "string" ? n : n.nombre)

/** La historia completa de una cuenta: el motor es común, el contenido sale del contrato. */
export function Historia({ p }: { p: PresentacionCuenta }) {
  const { portada, hoy, idea, comoFunciona, repetitivo, beneficios, consola, procesos, etapas, control, cierre } = p
  const config: ConfigMotor = {
    sistema: p.sistema,
    lobulos: idea.lobulos.map((l) => ({ nombre: l.nombre, color: l.color, nodos: l.nodos.map((n) => (typeof n === "string" ? { nombre: n } : n)) })),
    ...COLORES,
  }
  const len = (vh: number) => ({ "--len": `${vh}vh` }) as CSSProperties

  return (
    <CerebroHistoria config={config}>
      {/* 1. Portada: el cerebro entero */}
      <section className="ch-hero" data-scene="brain">
        <div className="ch-wrap">
          <p className="ch-eyebrow" data-rv>{portada.eyebrow}</p>
          <h1 data-rv><Rico>{portada.titulo}</Rico></h1>
          <p className="ch-lead" data-rv>{portada.bajada}</p>
          <p className="ch-cue" data-rv>{portada.pista}</p>
        </div>
      </section>

      {/* 2. Hoy: el cerebro en islas */}
      <section className="ch-pin ch-hoy" data-scene="chaos" data-ch="hoy" style={len(Math.max(260, hoy.dolores.length * VH_POR_DOLOR + 30))}>
        <div className="ch-stage">
          <div className="ch-wrap ch-inner">
            <div className="ch-swap">
              <h2 className="ch-h2 a"><Rico>{hoy.titulo}</Rico></h2>
              <h2 className="ch-h2 b"><Rico>{hoy.giro}</Rico></h2>
            </div>
            <ul className="ch-dolores">
              {hoy.dolores.map((d) => <li key={d} data-ch="dolor">{d}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. La idea: el cerebro con sus lóbulos */}
      <section className="ch-pin ch-idea" data-scene="idea" data-ch="idea" style={len((idea.lobulos.length + 2) * VH_POR_MOMENTO)}>
        <div className="ch-stage">
          <div className="ch-wrap">
            <div className="ch-copy">
              <div className="ch-blk on" data-ch="blk">
                <p className="ch-eyebrow">{idea.eyebrow}</p>
                <h2 className="ch-h2"><Rico>{idea.titulo}</Rico></h2>
                <p className="ch-lead">{idea.bajada}</p>
              </div>
              {idea.lobulos.map((l, i) => (
                <div key={l.nombre} className="ch-blk sg" data-ch="blk" style={{ "--c": `var(--ch-l${i})` } as CSSProperties}>
                  <p className="ch-eyebrow">{idea.rotuloLobulo}</p>
                  <h2 className="ch-h2">{l.nombre}</h2>
                  <p className="ch-lead">{l.texto}</p>
                  <p className="ch-nodos">{l.nodos.map(nombreNodo).join(" · ")}</p>
                </div>
              ))}
              <div className="ch-blk" data-ch="blk">
                <h2 className="ch-h2"><Rico>{idea.cierreTitulo}</Rico></h2>
                <p className="ch-lead">{idea.cierreBajada}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. El cerebro de fondo mientras se lee */}
      <div data-scene="dim">
        {comoFunciona && (
          <section className="ch-sec">
            <div className="ch-wrap">
              <div className="ch-head">
                <p className="ch-eyebrow" data-rv>{comoFunciona.eyebrow}</p>
                <h2 className="ch-h2" data-rv><Rico>{comoFunciona.titulo}</Rico></h2>
              </div>
              <div className="ch-flow" data-rv style={{ "--n": comoFunciona.pasos.length } as CSSProperties}>
                {comoFunciona.pasos.map((s) => (
                  <div key={s.titulo} className={s.central ? "core" : undefined}>
                    <span className={s.central ? "ch-tag on" : "ch-tag"}>{s.rotulo}</span>
                    <h3>{s.titulo}</h3>
                    <p>{s.texto}</p>
                  </div>
                ))}
              </div>
              {comoFunciona.nota && <p className="ch-note" data-rv>{comoFunciona.nota}</p>}
            </div>
          </section>
        )}

        {/* Lo repetitivo, medido: volumen, horas y quién lo toma */}
        <section className="ch-sec">
          <div className="ch-wrap">
            <div className="ch-head">
              <p className="ch-eyebrow" data-rv>{repetitivo.eyebrow}</p>
              <h2 className="ch-h2" data-rv><Rico>{repetitivo.titulo}</Rico></h2>
              {repetitivo.bajada && <p className="ch-lead" data-rv>{repetitivo.bajada}</p>}
            </div>
            <div className="ch-rep" data-rv role="table">
              <div className="th" role="row">
                {repetitivo.columnas.map((c) => <span key={c} role="columnheader">{c}</span>)}
              </div>
              {repetitivo.filas.map((f) => (
                <div key={f.tarea} role="row">
                  <span role="cell">{f.tarea}</span>
                  <span className="n" role="cell" data-col={repetitivo.columnas[1]}>{f.volumen}</span>
                  <span className="n" role="cell" data-col={repetitivo.columnas[2]}>{f.horas}</span>
                  <span role="cell"><span className={`ch-tipo ${f.tipo}`}>{repetitivo.tipos[f.tipo]}</span></span>
                </div>
              ))}
            </div>
            <div className="ch-rep-pie" data-rv>
              {repetitivo.total && <p>{repetitivo.total}</p>}
              <span className="ch-tag">{repetitivo.rotulo}</span>
            </div>
          </div>
        </section>

        {/* Skills en marcha */}
        <section className="ch-sec">
          <div className="ch-wrap">
            <div className="ch-head ch-centro">
              <p className="ch-eyebrow" data-rv>{consola.eyebrow}</p>
              <h2 className="ch-h2" data-rv><Rico>{consola.titulo}</Rico></h2>
            </div>
            <Consola sistema={p.sistema} consola={consola} colores={idea.lobulos.map((l) => l.color)} />
            <p className="ch-demo-note" data-rv>{consola.nota}</p>
          </div>
        </section>

        {/* Decisiones: dónde viven hoy y qué se resuelve solo con el criterio escrito */}
        <section className="ch-sec">
          <div className="ch-wrap">
            <div className="ch-head">
              <p className="ch-eyebrow" data-rv>{procesos.eyebrow}</p>
              <h2 className="ch-h2" data-rv><Rico>{procesos.titulo}</Rico></h2>
              {procesos.bajada && <p className="ch-lead" data-rv>{procesos.bajada}</p>}
            </div>
            <div>
              {procesos.items.map((it) => (
                <div key={it.titulo} className="ch-proc" data-rv>
                  <h3>{it.titulo}</h3>
                  <div className="was"><small>{procesos.rotuloHoy}</small><span>{it.hoy}</span></div>
                  <div className="now"><small>{procesos.rotuloCon}</small><span>{it.con}</span></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {beneficios && (
          <section className="ch-sec">
            <div className="ch-wrap">
              <div className="ch-head">
                <p className="ch-eyebrow" data-rv>{beneficios.eyebrow}</p>
                <h2 className="ch-h2" data-rv><Rico>{beneficios.titulo}</Rico></h2>
              </div>
              {beneficios.cifras && (
                <div className="ch-stats" data-rv style={{ "--n": beneficios.cifras.length } as CSSProperties}>
                  {beneficios.cifras.map((c) => (
                    <div key={c.texto} className="ch-stat">
                      <b data-count={c.valor} data-pre={c.prefijo} data-suf={c.sufijo}>
                        {(c.prefijo ?? "") + c.valor.toLocaleString(p.idioma === "en" ? "en-US" : "es-AR") + (c.sufijo ?? "")}
                      </b>
                      <span>{c.texto}</span>
                    </div>
                  ))}
                </div>
              )}
              <div className="ch-list" data-rv>
                {beneficios.items.map((it) => (
                  <div key={it.titulo} className="ch-item"><h3>{it.titulo}</h3><p>{it.texto}</p></div>
                ))}
              </div>
              {beneficios.fuente && <p className="ch-src" data-rv>{beneficios.fuente}</p>}
            </div>
          </section>
        )}
      </div>

      {/* 5. Etapas: el cerebro se enciende por partes */}
      <section className="ch-pin ch-etapas" data-scene="phases" data-ch="etapas" style={len(etapas.fases.length * VH_POR_FASE)}>
        <div className="ch-stage">
          <div className="ch-wrap">
            <div className="ch-txt" data-ch="etapas-txt">
              <p className="ch-eyebrow">{etapas.eyebrow}</p>
              <h2 className="ch-h2"><Rico>{etapas.titulo}</Rico></h2>
              <div className="ch-steps">
                {etapas.fases.map((f, i) => (
                  <span key={f.rotulo} className={i === 0 ? "ch-tag on" : "ch-tag"} data-ch="paso">{f.rotulo}</span>
                ))}
              </div>
              <div className="ch-phases">
                {etapas.fases.map((f, i) => (
                  <div key={f.rotulo} className={i === 0 ? "ch-phase on" : "ch-phase"} data-ch="fase">
                    <h3>{f.titulo}</h3>
                    <p>{f.texto}</p>
                    <p className="res"><b>{etapas.rotuloResultado}</b> {f.resultado}</p>
                  </div>
                ))}
              </div>
              {etapas.nota && <p className="ch-src">{etapas.nota}</p>}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Control */}
      <section className="ch-sec ch-control" data-scene="dim2">
        <div className="ch-wrap">
          <div className="ch-head">
            <p className="ch-eyebrow" data-rv>{control.eyebrow}</p>
            <h2 className="ch-h2" data-rv><Rico>{control.titulo}</Rico></h2>
          </div>
          <div className="ch-list x3" data-rv>
            {control.items.map((it) => (
              <div key={it.titulo} className="ch-item"><h3>{it.titulo}</h3><p>{it.texto}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Cierre */}
      <section className="ch-cierre" data-scene="end">
        <div className="ch-wrap">
          <p data-rv><Rico>{cierre.frase}</Rico></p>
          {cierre.bajada && <p className="ch-cierre-bajada" data-rv>{cierre.bajada}</p>}
          {cierre.cta && (
            <Link href={cierre.cta.href} className="ch-cta" data-rv>{cierre.cta.texto}</Link>
          )}
        </div>
      </section>
    </CerebroHistoria>
  )
}
