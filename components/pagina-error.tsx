import type { FormEvent } from "react"
import { display, sans, mono } from "@/app/fonts"
import { Logo } from "@/components/logo"
import { global } from "@/content/global"
import type { Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export const tituloError = (idiomas: readonly Locale[]) =>
  `${idiomas.map((l) => global[l].errorContent.titulo).join(" / ")} | INNOV.AS`

/**
 * Contenido de la página de error, para app/global-error.tsx y pages/500.tsx. No usa SiteShell: la dirección puede
 * llevar la empresa y el código de un plan, y acá no corre ningún tracker ni se escribe el error en la consola.
 */
export function PaginaError({ idiomas }: { idiomas: readonly Locale[] }) {
  return (
    <div className={cn(display.variable, sans.variable, mono.variable, "min-h-screen bg-paper font-sans text-ink antialiased selection:bg-teal/20")}>
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-10">
        <Logo className="h-11 w-auto self-start" />
        <div className="my-auto grid gap-16 py-16">
          {idiomas.map((l) => (
            <Mensaje key={l} locale={l} />
          ))}
        </div>
      </main>
    </div>
  )
}

// Vuelve a pedir el documento entero. El retry() de Next repetiría la página de error, no la que falló.
function recargar(e: FormEvent) {
  e.preventDefault()
  window.location.reload()
}

function Mensaje({ locale }: { locale: Locale }) {
  const { eyebrow, titulo, acento, texto, reintentar, contacto } = global[locale].errorContent
  return (
    <section lang={locale}>
      <p className="font-mono text-xs uppercase tracking-wider text-teal">{eyebrow}</p>
      <h1 className="mt-6 max-w-3xl font-display text-poster-sm font-bold leading-[1.05] tracking-tight">
        {titulo.replace(acento, "")}
        <em className="text-teal">{acento}</em>
      </h1>
      <p className="mt-6 max-w-xl text-[17px] leading-[1.6] text-ink-70">{texto}</p>
      {/* Es un formulario para que el botón también funcione sin JavaScript: vuelve a pedir la misma dirección. */}
      <form className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4" onSubmit={recargar}>
        <button
          type="submit"
          className="rounded-full bg-teal px-7 py-3 text-base font-bold text-on-brand transition-transform hover:-translate-y-0.5 hover:shadow-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal motion-reduce:transition-none"
        >
          {reintentar}
        </button>
        <a
          href={contacto.href}
          className="py-2.5 text-base font-bold text-teal underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
        >
          {contacto.label}
        </a>
      </form>
    </section>
  )
}
