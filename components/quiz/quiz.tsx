"use client"

import { useEffect, useRef, useState, type MouseEvent } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Arrow, ArrowText } from "@/components/arrow"
import { ArrowList } from "@/components/arrow-list"
import { useLocale } from "@/components/locale-provider"
import { Contacto } from "@/components/quiz/contacto"
import { ConAcento, Pregunta } from "@/components/quiz/pregunta"
import { Resultado } from "@/components/quiz/resultado"
import { contactoFormSchema, type ContactoValues } from "@/content/informe"
import { fichaDe, quiz } from "@/content/quiz"
import { hayQueRecargar } from "@/lib/informe-flujo"
import { recorridoQuiz } from "@/lib/medicion"
import { PREGUNTAS, avanceParaGuardar, leerLink, primeraSinResponder, recuperar, responder, respondidas, type PreguntaId, type Respuestas } from "@/lib/quiz"
import { cn } from "@/lib/utils"

const CLAVE = "quiz-diagnostico"
/** Lo que se ve la opción marcada antes de cambiar de pregunta. */
const PAUSA_MS = 200
/** Un segundo clic en este lapso y en el mismo lugar es del doble clic, y no de la pregunta nueva. */
const DOBLE_CLIC_MS = 500
const DOBLE_CLIC_PX = 24

type Pantalla = PreguntaId | "resultado"

const conMenosMovimiento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

function leerAvance(): string | null {
  try {
    return sessionStorage.getItem(CLAVE)
  } catch {
    return null
  }
}

/**
 * El quiz de diagnóstico: la oferta con la primera pregunta, las demás de a una y el resultado, todo en el navegador. El
 * avance y el link de entrada se leen en un efecto, así la página se prerenderiza con la primera pregunta.
 */
export function Quiz() {
  const locale = useLocale()
  const { oferta, recorrido, sinJs } = quiz[locale]
  const [respuestas, setRespuestas] = useState<Respuestas>({})
  const [pantalla, setPantalla] = useState<Pantalla>("rubro")
  const [listo, setListo] = useState(false)
  const [avanzando, setAvanzando] = useState(false)
  /** Si la persona ya cambió de pantalla: al cargar no se anima ni se mueve el foco. */
  const [movida, setMovida] = useState(false)
  /** Solo en memoria: el contacto no se guarda con el avance. Los errores se enfocan en <Contacto />. */
  const contacto = useForm<ContactoValues>({
    resolver: zodResolver(contactoFormSchema(locale)),
    defaultValues: { nombre: "", email: "", empresa: "", web: "" },
    shouldFocusError: false,
  })
  const enviando = contacto.formState.isSubmitting
  const [enviadoA, setEnviadoA] = useState<string | null>(null)
  const [medicion] = useState(recorridoQuiz)
  const espera = useRef<ReturnType<typeof setTimeout> | null>(null)
  /** Cuándo y dónde fue el último clic que cambió de pantalla. */
  const ultimoClic = useRef({ t: -DOBLE_CLIC_MS, x: 0, y: 0 })
  const posicion = useRef({ x: 0, y: 0 })
  /** Si lo último que se usó fue el mouse o el dedo, y no una tecla. */
  const conPuntero = useRef(false)
  const seccionRef = useRef<HTMLElement>(null)
  const tituloRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const s = window.__seguimiento
    // <Seguimiento /> está por recargar la página: lo que se responda ahora se perdería, y podría quedar grabado.
    if (s && hayQueRecargar(window.location.pathname, s.hechos, s.conHubspot())) return
    const avance = recuperar(leerAvance(), (rubro) => fichaDe(rubro, locale).oportunidades.map((o) => o.id))
    const { rubro: rubroDelLink } = leerLink(window.location.search)
    if (avance?.respuestas.rubro) {
      medicion.retomar(respondidas(avance.respuestas, rubroDelLink), avance.pregunta)
      setRespuestas(avance.respuestas)
      setPantalla(avance.pregunta)
    } else {
      const delLink = responder({}, "rubro", rubroDelLink)
      setRespuestas(delLink)
      setPantalla(primeraSinResponder(delLink) ?? "rubro")
    }
    setListo(true)
  }, [locale, medicion])

  useEffect(() => {
    if (listo) medicion.ver(pantalla)
  }, [listo, pantalla, medicion])

  useEffect(() => {
    if (!listo) return
    const { rubro: rubroDelLink } = leerLink(window.location.search)
    const avance = enviadoA ? null : avanceParaGuardar(respuestas, pantalla === "resultado" ? "nota" : pantalla, rubroDelLink)
    try {
      if (avance === null) sessionStorage.removeItem(CLAVE)
      else sessionStorage.setItem(CLAVE, avance)
    } catch {
      // Sin almacenamiento el quiz funciona igual; solo no retoma al recargar.
    }
  }, [listo, respuestas, pantalla, enviadoA])

  useEffect(() => {
    if (!movida) return
    seccionRef.current?.scrollIntoView({ block: "start", behavior: "instant" })
    tituloRef.current?.focus({ preventScroll: true })
  }, [movida, pantalla])

  useEffect(
    () => () => {
      if (espera.current) clearTimeout(espera.current)
      espera.current = null
    },
    [],
  )

  const ir = (destino: Pantalla) => {
    espera.current = null
    setAvanzando(false)
    setMovida(true)
    setPantalla(destino)
  }

  const siguiente = (r: Respuestas): Pantalla =>
    pantalla === "nota" || pantalla === "resultado" ? (primeraSinResponder(r) ?? "resultado") : PREGUNTAS[PREGUNTAS.indexOf(pantalla) + 1]

  /** Las respuestas con la de esta pantalla, o null si no es una opción de acá. */
  const conRespuesta = (valor: unknown): Respuestas | null => {
    if (pantalla === "resultado") return null
    if (pantalla === "tarea" && !(respuestas.rubro && fichaDe(respuestas.rubro, locale).oportunidades.some((o) => o.id === valor))) return null
    const nuevas = responder(respuestas, pantalla, valor)
    return nuevas[pantalla] === valor ? nuevas : null
  }

  // detail solo no alcanza: no todos los navegadores mandan 0 en el clic que disparan las flechas.
  const esPuntero = (e: MouseEvent) => conPuntero.current && e.detail > 0
  const esDobleClic = (e: MouseEvent) => {
    const { t, x, y } = ultimoClic.current
    return performance.now() - t < DOBLE_CLIC_MS && Math.hypot(e.clientX - x, e.clientY - y) < DOBLE_CLIC_PX
  }
  const marcarClic = () => {
    ultimoClic.current = { t: performance.now(), ...posicion.current }
  }

  const anotar = (nuevas: Respuestas) => {
    medicion.responder(leerLink(window.location.search).origen)
    setRespuestas(nuevas)
  }

  const elegir = (valor: unknown) => {
    if (!listo || espera.current) return
    const nuevas = conRespuesta(valor)
    if (nuevas) anotar(nuevas)
  }

  const responderYSeguir = (valor: unknown) => {
    if (!listo || espera.current) return
    const nuevas = conRespuesta(valor)
    if (!nuevas) return
    marcarClic()
    anotar(nuevas)
    const destino = siguiente(nuevas)
    if (conMenosMovimiento()) return ir(destino)
    setAvanzando(true)
    espera.current = setTimeout(() => ir(destino), PAUSA_MS)
  }

  const seguir = () => {
    marcarClic()
    ir(siguiente(respuestas))
  }

  const volver = () => {
    if (espera.current || enviando) return
    marcarClic()
    ir(pantalla === "resultado" ? "nota" : PREGUNTAS[PREGUNTAS.indexOf(pantalla) - 1])
  }

  const esPortada = pantalla === "rubro"
  const numero = pantalla === "resultado" ? PREGUNTAS.length : PREGUNTAS.indexOf(pantalla) + 1

  const cabecera = (
    <div className="mb-8">
      <div className={cn("flex items-center justify-between gap-6", esPortada ? "pb-3" : "min-h-12")}>
        {/* Con el pedido enviado no hay a qué volver. */}
        {!esPortada && !enviadoA && (
          <button
            type="button"
            onClick={volver}
            disabled={enviando}
            className="-ml-2 min-h-12 px-2 text-base font-bold text-teal underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-teal disabled:opacity-50"
          >
            <Arrow className="mr-1 rotate-180" /> {recorrido.volver}
          </button>
        )}
        {/* El lector de pantalla lo lee en el título. */}
        {pantalla !== "resultado" && (
          <p aria-hidden className="font-mono text-sm text-ink-70">
            {String(numero).padStart(2, "0")} / {PREGUNTAS.length}
          </p>
        )}
      </div>
      {pantalla !== "resultado" && (
        <div aria-hidden className="h-0.5 bg-line">
          <div className="h-full bg-teal transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${(numero / PREGUNTAS.length) * 100}%` }} />
        </div>
      )}
    </div>
  )

  const pregunta = pantalla !== "resultado" && (
    <div key={pantalla} className={cn(movida && "animate-[sube_300ms_var(--ease-out-quint)]")}>
      <Pregunta
        id={pantalla}
        respuestas={respuestas}
        locale={locale}
        inactiva={!listo}
        avanzando={avanzando}
        tituloRef={tituloRef}
        esPuntero={esPuntero}
        onElegir={elegir}
        onResponder={responderYSeguir}
        onEscribir={(cambio) => setRespuestas({ ...respuestas, ...cambio })}
        onSeguir={seguir}
      />
    </div>
  )

  return (
    <section
      ref={seccionRef}
      className="scroll-mt-(--alto-nav) border-b border-line"
      onPointerDownCapture={(e) => {
        conPuntero.current = true
        posicion.current = { x: e.clientX, y: e.clientY }
      }}
      onKeyDownCapture={() => {
        conPuntero.current = false
      }}
      // El segundo clic de un doble clic no responde, no sigue ni vuelve en la pantalla nueva, ni le saca el foco al título.
      onMouseDownCapture={(e) => {
        if (esDobleClic(e)) e.preventDefault()
      }}
      onClickCapture={(e) => {
        if (!esPuntero(e) || !esDobleClic(e)) return
        e.preventDefault()
        e.stopPropagation()
      }}
    >
      {esPortada ? (
        <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 px-6 pt-8 pb-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:py-20">
          <div>
            <p className="font-mono text-xs tracking-wider text-teal uppercase">
              <ArrowText>{oferta.eyebrow}</ArrowText>
            </p>
            <h1 className="mt-4 font-display text-2xl leading-[1.05] font-bold tracking-tight text-balance text-ink lg:mt-6 lg:text-poster-sm lg:leading-[1.05]">
              <ConAcento titulo={oferta.titulo} acento={oferta.acento} />
            </h1>
            <p className="mt-4 max-w-xl text-[17px] leading-[1.5] text-ink-70 lg:mt-6 lg:leading-[1.6]">{oferta.bajada}</p>
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            {/* Sin JavaScript no se puede responder: la pregunta queda en el HTML, pero en su lugar se ve el link a contacto. */}
            <noscript>
              <style>{"[data-con-js]{display:none}"}</style>
              <p className="border-t border-ink pt-6 text-[17px] leading-[1.6] text-ink">
                {sinJs.texto}{" "}
                <a href={sinJs.href} className="font-bold text-teal underline underline-offset-4">
                  {sinJs.link}
                </a>
                .
              </p>
            </noscript>
            <div data-con-js>
              {cabecera}
              {pregunta}
            </div>
          </div>
          <div className="border-t border-ink pt-6">
            <h2 className="font-mono text-xs tracking-wider text-ink-40 uppercase">{oferta.llevas}</h2>
            <ArrowList items={oferta.items} className="mt-5" />
            <p className="mt-6 text-[17px] font-bold text-ink">{oferta.regalo}</p>
          </div>
        </div>
      ) : (
        <div className={cn("mx-auto px-6 pt-8 pb-16 lg:pt-12 lg:pb-20", pantalla === "resultado" ? "max-w-6xl" : "min-h-[48rem] max-w-3xl")}>
          {cabecera}
          {pregunta || (
            <Resultado respuestas={respuestas} locale={locale} tituloRef={tituloRef}>
              <Contacto respuestas={respuestas} locale={locale} form={contacto} enviadoA={enviadoA} onEnviado={setEnviadoA} />
            </Resultado>
          )}
        </div>
      )}
    </section>
  )
}
