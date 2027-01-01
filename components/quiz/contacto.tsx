"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import type { UseFormReturn } from "react-hook-form"
import { enviarQuiz } from "@/app/[lang]/informe/actions"
import { ConAcento, botonPrimario } from "@/components/quiz/pregunta"
import { Input } from "@/components/ui/input"
import type { ContactoValues } from "@/content/informe"
import { plan } from "@/content/plan"
import { quiz } from "@/content/quiz"
import { pathFor, type Locale } from "@/lib/i18n"
import { medir } from "@/lib/medicion"
import { leerLink, type Respuestas } from "@/lib/quiz"

const CAMPOS = [
  { id: "nombre", autoComplete: "name" },
  { id: "email", type: "email", autoComplete: "email" },
  { id: "empresa", autoComplete: "organization" },
  { id: "web", inputMode: "url", autoComplete: "url", autoCapitalize: "none", spellCheck: false },
] as const

interface ContactoProps {
  respuestas: Respuestas
  locale: Locale
  /** Vive en el quiz: lo escrito sigue ahí al volver a una pregunta y regresar. */
  form: UseFormReturn<ContactoValues>
  /** A qué correo se mandó, o null si todavía no se mandó. */
  enviadoA: string | null
  onEnviado: (email: string) => void
}

/** El pedido del plan, debajo del resultado. Si algo falla, el resultado y lo escrito quedan. */
export function Contacto({ respuestas, locale, form, enviadoA, onEnviado }: ContactoProps) {
  const { contacto: c, errores, exito } = quiz[locale]
  const { register, handleSubmit, setError, setFocus, formState } = form
  const { errors, isSubmitting, submitCount } = formState
  const [falla, setFalla] = useState<string | null>(null)
  /**
   * El primer campo con error del último envío, el único que se anuncia. envio lo vuelve a anunciar si se repite. Al
   * escribir deja de ser una alerta: si el mensaje cambia, no interrumpe.
   */
  const [aviso, setAviso] = useState<{ campo: keyof ContactoValues; envio: number } | null>(null)
  /** Hay un envío en curso. Con una ref, un segundo Enter no llega a mandar otro antes de que se deshabilite el botón. */
  const enCurso = useRef(false)
  const botonRef = useRef<HTMLButtonElement>(null)
  const exitoRef = useRef<HTMLParagraphElement>(null)

  // Al terminar un envío, ya con el resultado en pantalla: el foco va a lo que hay que leer o corregir.
  useEffect(() => {
    if (!enCurso.current) return
    enCurso.current = false
    const conError = CAMPOS.find(({ id }) => errors[id])
    if (enviadoA) exitoRef.current?.focus()
    else if (conError) setAviso({ campo: conError.id, envio: submitCount })
    // El botón pierde el foco al deshabilitarse.
    else if (document.activeElement === document.body) botonRef.current?.focus()
  }, [submitCount])

  // Recién con la alerta en pantalla, que ya no describe al campo: así el foco no la lee otra vez.
  useEffect(() => {
    if (aviso) setFocus(aviso.campo)
  }, [aviso])

  const mandar = async (datos: ContactoValues) => {
    try {
      const resultado = await enviarQuiz({ respuestas, contacto: datos, link: leerLink(window.location.search) }, locale)
      if (resultado.ok) {
        medir("generate_lead", { method: "quiz" })
        onEnviado(datos.email)
      } else if (resultado.campo === "email") {
        medir("email_rejected")
        setError("email", { message: resultado.mensaje })
      } else {
        setFalla(resultado.mensaje)
      }
    } catch {
      setFalla(errores.generico)
    }
  }

  const enviar = (e: FormEvent) => {
    e.preventDefault()
    if (enCurso.current) return
    enCurso.current = true
    setFalla(null)
    setAviso(null)
    void handleSubmit(mandar)(e)
  }

  if (enviadoA) {
    return (
      <section className="mt-16 border-t border-ink pt-8">
        <p ref={exitoRef} tabIndex={-1} className="max-w-3xl font-display text-xl leading-[1.2] font-bold text-balance break-words text-teal outline-none md:text-2xl md:leading-[1.2]">
          {exito(enviadoA)}
        </p>
      </section>
    )
  }

  return (
    <section className="mt-16 grid gap-x-16 gap-y-8 border-t border-ink pt-8 lg:grid-cols-2">
      <div>
        <h2 className="font-display text-2xl leading-[1.15] font-bold tracking-tight text-balance text-ink">
          <ConAcento titulo={c.titulo} acento={c.acento} />
        </h2>
        <p className="mt-4 text-[17px] leading-[1.6] text-ink-70">{c.bajada}</p>
        <p className="mt-4 text-[17px] font-bold text-ink">{c.regalo}</p>
      </div>

      <form action={pathFor("/informe", locale)} method="post" noValidate onSubmit={enviar} className="space-y-6">
        {CAMPOS.map(({ id, ...atributos }) => {
          const error = errors[id]?.message
          const ayuda = id === "email" ? c.campos.emailAyuda : null
          const ayudaDebajo = id === "web" ? c.campos.webAyuda : null
          const avisado = aviso?.campo === id
          // La alerta ya anuncia su error. Los de los demás campos se leen al llegar a cada uno.
          const descripcion = [(ayuda || ayudaDebajo) && `${id}-ayuda`, error && !avisado && `${id}-error`].filter(Boolean).join(" ")
          return (
            <div key={id}>
              <label htmlFor={id} className="block text-base font-bold text-ink">
                {c.campos[id]}
              </label>
              {ayuda && (
                <p id={`${id}-ayuda`} className="mt-1 text-sm text-ink-70">
                  {ayuda}
                </p>
              )}
              <Input
                id={id}
                {...atributos}
                {...register(id, { onChange: () => setAviso(null) })}
                placeholder={id === "web" ? c.campos.webEjemplo : undefined}
                required
                aria-invalid={error !== undefined}
                aria-describedby={descripcion || undefined}
                className="mt-2 h-12 border-ink-40 md:text-base"
              />
              {ayudaDebajo && (
                <p id={`${id}-ayuda`} className="mt-2 text-sm text-ink-70">
                  {ayudaDebajo}
                </p>
              )}
              {error && (
                <p key={avisado ? aviso.envio : undefined} id={`${id}-error`} role={avisado ? "alert" : undefined} className="mt-2 text-sm font-medium text-danger">
                  {error}
                </p>
              )}
            </div>
          )
        })}

        <div>
          <button ref={botonRef} type="submit" disabled={isSubmitting} className={`${botonPrimario} w-full disabled:pointer-events-none disabled:opacity-50 sm:w-auto`}>
            {isSubmitting ? c.campos.enviando : c.campos.enviar}
          </button>
          {falla && (
            <p role="alert" className="mt-4 text-base font-medium text-danger">
              {falla}
            </p>
          )}
          <p className="mt-4 text-sm leading-[1.5] text-ink-70">
            {c.privacidad.texto}{" "}
            <a href={c.privacidad.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-teal">
              {c.privacidad.link}
              <span className="sr-only"> ({plan[locale].nuevaPestana})</span>
            </a>
            .
          </p>
        </div>
      </form>
    </section>
  )
}
