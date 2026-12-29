"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { informe, informeFormSchema, RUBROS, type InformeFormValues } from "@/content/informe"
import { contacto } from "@/content/contacto"
import { pathFor } from "@/lib/i18n"
import { medir } from "@/lib/medicion"
import { cn } from "@/lib/utils"
import { useLocale } from "@/components/locale-provider"
import { enviarInforme } from "@/app/[lang]/informe/actions"

const selectClass = "mt-2 block h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm text-ink"

export function InformeForm() {
  const locale = useLocale()
  const { fields, rubros, exito, privacidad, formErrors } = informe[locale]
  const { tamanos } = contacto[locale]
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<InformeFormValues>({
    resolver: zodResolver(informeFormSchema(locale)),
  })

  const onSubmit = async (data: InformeFormValues) => {
    setStatus(null)
    try {
      const resultado = await enviarInforme(data, locale)
      if (resultado.ok) {
        medir("generate_lead", { method: "informe" })
        setStatus({ type: "success", message: exito(data.email) })
        reset()
        return
      }
      if (resultado.campo === "email") {
        setError("email", { message: resultado.mensaje }, { shouldFocus: true })
        return
      }
      setStatus({ type: "error", message: resultado.mensaje })
    } catch {
      setStatus({ type: "error", message: formErrors.generico })
    }
  }

  return (
    <form action={pathFor("/informe", locale)} onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="nombre">{fields.nombre}</Label>
          <Input id="nombre" autoComplete="name" {...register("nombre")} className="mt-2" />
          {errors.nombre && <p className="mt-1 text-xs text-danger">{errors.nombre.message}</p>}
        </div>
        <div>
          <Label htmlFor="email">{fields.email}</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-describedby={errors.email ? "email-ayuda email-error" : "email-ayuda"}
            {...register("email")}
            className="mt-2"
          />
          <p id="email-ayuda" className="mt-1 text-xs text-ink-40">{fields.emailAyuda}</p>
          {errors.email && <p id="email-error" className="mt-1 text-xs text-danger">{errors.email.message}</p>}
        </div>
        <div>
          <Label htmlFor="empresa">{fields.empresa}</Label>
          <Input id="empresa" autoComplete="organization" {...register("empresa")} className="mt-2" />
          {errors.empresa && <p className="mt-1 text-xs text-danger">{errors.empresa.message}</p>}
        </div>
        <div>
          <Label htmlFor="web">{fields.web}</Label>
          <Input id="web" type="text" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} placeholder={fields.webPlaceholder} {...register("web")} className="mt-2" />
          {errors.web && <p className="mt-1 text-xs text-danger">{errors.web.message}</p>}
        </div>
        <div>
          <Label htmlFor="rubro">{fields.rubro}</Label>
          <select id="rubro" defaultValue="" {...register("rubro")} className={selectClass}>
            <option value="" disabled>{fields.elige}</option>
            {RUBROS.map((rubro) => (
              <option key={rubro} value={rubro}>{rubros[rubro]}</option>
            ))}
          </select>
          {errors.rubro && <p className="mt-1 text-xs text-danger">{errors.rubro.message}</p>}
        </div>
        <div>
          <Label htmlFor="tamano">{fields.tamano}</Label>
          <select id="tamano" defaultValue="" {...register("tamano")} className={selectClass}>
            <option value="" disabled>{fields.elige}</option>
            {tamanos.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          {errors.tamano && <p className="mt-1 text-xs text-danger">{errors.tamano.message}</p>}
        </div>
      </div>

      <div>
        <Label htmlFor="nota">{fields.nota}</Label>
        <Textarea id="nota" {...register("nota")} className="mt-2" rows={3} />
        {errors.nota && <p className="mt-1 text-xs text-danger">{errors.nota.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          "w-full rounded-full bg-teal px-7 py-3 text-base font-bold text-on-brand transition-transform",
          "hover:-translate-y-0.5 hover:shadow-teal disabled:opacity-50"
        )}
      >
        {isSubmitting ? fields.enviando : fields.enviar}
      </button>
      <p className="text-center text-xs text-ink-40">
        {privacidad.texto}{" "}
        <a href={privacidad.href} className="underline hover:text-teal">
          {privacidad.link}
        </a>
        .
      </p>

      {status && (
        <p
          role="status"
          className={cn(
            "rounded p-3 text-center text-sm",
            status.type === "success" ? "bg-teal/10 text-teal" : "bg-danger/10 text-danger"
          )}
        >
          {status.message}
        </p>
      )}
    </form>
  )
}
