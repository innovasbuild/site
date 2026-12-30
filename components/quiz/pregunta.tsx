"use client"

import { useId, useRef, useState, type FormEvent, type MouseEvent, type Ref } from "react"
import { flushSync } from "react-dom"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ayudaDe, opcionesDe, quiz } from "@/content/quiz"
import { pathFor, type Locale } from "@/lib/i18n"
import { PREGUNTAS, primeraSinResponder, type PreguntaId, type Respuestas } from "@/lib/quiz"
import { cn } from "@/lib/utils"

const NOTA_MAX = 500

export const botonPrimario =
  "min-h-12 rounded-full bg-teal px-7 py-3 text-base font-bold text-on-brand transition-transform hover:-translate-y-0.5 hover:shadow-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal motion-reduce:transition-none motion-reduce:hover:translate-y-0"

/** Un título con su palabra o frase en itálica teal. */
export function ConAcento({ titulo, acento }: { titulo: string; acento: string }) {
  const [antes, ...despues] = titulo.split(acento)
  return (
    <>
      {antes}
      <em className="text-teal">{acento}</em>
      {despues.join(acento)}
    </>
  )
}

interface PreguntaProps {
  id: PreguntaId
  respuestas: Respuestas
  locale: Locale
  /** Todavía se lee el avance: la pregunta se ve, pero no responde. */
  inactiva: boolean
  /** Ya se eligió y está por cambiar de pregunta. */
  avanzando: boolean
  /** El título, que recibe el foco al llegar. */
  tituloRef: Ref<HTMLHeadingElement>
  /** Si el clic es del mouse o del dedo, y no del teclado ni de un lector de pantalla. */
  esPuntero: (e: MouseEvent) => boolean
  /** Guarda la respuesta sin cambiar de pregunta. */
  onElegir: (valor: unknown) => void
  /** Guarda la respuesta y pasa a la siguiente. */
  onResponder: (valor: unknown) => void
  /** Guarda el rubro escrito o la nota, tal como están en el campo. */
  onEscribir: (cambio: Pick<Respuestas, "rubroTexto" | "nota">) => void
  /** Pasa a la siguiente con lo que ya está respondido. */
  onSeguir: () => void
}

/** Una pregunta con sus opciones (radios reales) o su campo de texto, y el botón para seguir sin mouse. */
export function Pregunta({ id, respuestas, locale, inactiva, avanzando, tituloRef, esPuntero, onElegir, onResponder, onEscribir, onSeguir }: PreguntaProps) {
  const { preguntas, recorrido, errores } = quiz[locale]
  const base = useId()
  const [error, setError] = useState<string | null>(null)
  const campoRef = useRef<HTMLInputElement & HTMLTextAreaElement>(null)

  const p = preguntas[id]
  const numero = PREGUNTAS.indexOf(id) + 1
  // La primera comparte pantalla con la oferta, que tiene el h1.
  const Titulo = id === "rubro" ? "h2" : "h1"
  const esNota = id === "nota"
  const esOtra = id === "rubro" && respuestas.rubro === "otro"
  const nota = respuestas.nota ?? ""
  const largoNota = [...nota].length
  const ayuda = ayudaDe(id, respuestas.rubro, locale)

  const enviar = (e: FormEvent) => {
    e.preventDefault()
    if (inactiva || avanzando) return
    const problema =
      esNota && largoNota > NOTA_MAX ? errores.notaLarga : esOtra && primeraSinResponder(respuestas) === "rubro" ? preguntas.rubro.otra.error : null
    setError(problema)
    if (problema) campoRef.current?.focus()
    else if (esNota || respuestas[id] !== undefined) onSeguir()
  }

  const escribir = (cambio: Pick<Respuestas, "rubroTexto" | "nota">) => {
    setError(null)
    onEscribir(cambio)
  }

  /** Clic, toque o Enter. "Otra" no avanza: lleva al campo, en el mismo gesto para que el celular abra el teclado. */
  const responder = (valor: string | number) => {
    if (id !== "rubro" || valor !== "otro") return onResponder(valor)
    flushSync(() => onElegir(valor))
    campoRef.current?.focus()
  }

  // La alerta ya lo anuncia: no describe además al campo, que recibe el foco, para que no se lea dos veces.
  const mensajeError = error && (
    <p role="alert" className="mt-2 text-sm font-medium text-danger">
      {error}
    </p>
  )

  return (
    <form action={pathFor("/informe", locale)} method="post" noValidate onSubmit={enviar}>
      <fieldset disabled={inactiva} aria-labelledby={`${base}-titulo`} aria-describedby={ayuda ? `${base}-ayuda` : undefined} className="min-w-0">
        <legend className="w-full">
          <Titulo
            ref={tituloRef}
            tabIndex={-1}
            className="font-display text-xl leading-[1.15] font-bold tracking-tight text-balance text-ink outline-none md:text-2xl md:leading-[1.15]"
          >
            <span className="sr-only">{recorrido.avance(numero, PREGUNTAS.length)}. </span>
            <span id={`${base}-titulo`}>
              <ConAcento titulo={p.titulo} acento={p.acento} />
            </span>
          </Titulo>
        </legend>
        {ayuda && (
          <p id={`${base}-ayuda`} className="mt-3 text-base leading-[1.5] text-ink-70">
            {ayuda}
          </p>
        )}

        {id === "nota" ? (
          <div className="mt-6">
            <Textarea
              ref={campoRef}
              rows={5}
              value={nota}
              onChange={(e) => escribir({ nota: e.target.value })}
              aria-labelledby={`${base}-titulo`}
              aria-describedby={`${base}-ayuda`}
              aria-invalid={error !== null}
              className="min-h-36 border-ink-40 md:text-base"
            />
            <p aria-hidden className={cn("mt-2 text-right font-mono text-xs", largoNota > NOTA_MAX ? "text-danger" : "text-ink-40")}>
              {largoNota} / {NOTA_MAX}
            </p>
            {mensajeError}
          </div>
        ) : (
          <div className="mt-6 divide-y divide-line border border-line">
            {opcionesDe(id, respuestas.rubro ?? "otro", locale).map(({ valor, texto }) => {
              const elegida = respuestas[id] === valor
              return (
                <label
                  key={valor}
                  className={cn(
                    "relative flex min-h-12 items-center gap-4 px-4 py-3 text-base leading-[1.35] transition-colors duration-fast",
                    "hover:z-10 hover:text-teal hover:ring-1 hover:ring-teal",
                    "has-[:focus-visible]:z-20 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-teal",
                    elegida ? "z-10 font-bold text-teal ring-1 ring-teal" : "text-ink",
                  )}
                >
                  {/* Cubre la fila: el clic real llega directo al radio y avanza. El que dispara el navegador con las flechas o la
                      barra, o un lector de pantalla, solo elige, y aparece el botón para seguir. Todo pasa por onClick;
                      onChange está porque React lo pide en un campo controlado. */}
                  <input
                    type="radio"
                    name={id}
                    value={valor}
                    checked={elegida}
                    onChange={() => {}}
                    onClick={(e) => (esPuntero(e) ? responder(valor) : onElegir(valor))}
                    onKeyDown={(e) => {
                      if (e.key !== "Enter") return
                      e.preventDefault()
                      if (!e.repeat) responder(valor)
                    }}
                    className="absolute inset-0 size-full cursor-pointer appearance-none outline-none"
                  />
                  <span aria-hidden className={cn("grid size-4 shrink-0 place-items-center rounded-full border", elegida ? "border-teal" : "border-ink-40")}>
                    {elegida && <span className="size-2 rounded-full bg-teal" />}
                  </span>
                  {texto}
                </label>
              )
            })}
          </div>
        )}

        {esOtra && (
          <div className="mt-6">
            <label htmlFor={`${base}-otra`} className="block text-base font-bold text-ink">
              {preguntas.rubro.otra.etiqueta}
            </label>
            <p id={`${base}-otra-ayuda`} className="mt-1 text-sm text-ink-70">
              {preguntas.rubro.otra.ayuda}
            </p>
            <Input
              ref={campoRef}
              id={`${base}-otra`}
              type="text"
              autoComplete="off"
              value={respuestas.rubroTexto ?? ""}
              onChange={(e) => escribir({ rubroTexto: e.target.value })}
              aria-describedby={`${base}-otra-ayuda`}
              aria-invalid={error !== null}
              className="mt-3 h-12 border-ink-40 md:text-base"
            />
            {mensajeError}
          </div>
        )}

        {/* El lugar del botón está siempre, para que la pantalla no salte cuando aparece. */}
        <div className="mt-6 min-h-12">
          {(esNota || (respuestas[id] !== undefined && !avanzando)) && (
            <button type="submit" className={botonPrimario}>
              {esNota ? recorrido.verResultado : recorrido.seguir}
            </button>
          )}
        </div>
      </fieldset>
    </form>
  )
}
