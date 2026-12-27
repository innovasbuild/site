"use client"

import { medir } from "@/lib/medicion"
import { cn } from "@/lib/utils"

/** Link a la agenda, en otra pestaña. Registra el clic sin ningún dato del plan. */
export function BotonReunion({ href, texto, nuevaPestana, surface = "light" }: {
  href: string
  texto: string
  nuevaPestana: string
  surface?: "light" | "dark"
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => medir("agenda_click", { method: "plan" })}
      className={cn(
        "inline-block rounded-full px-7 py-3 text-center text-base font-bold text-on-brand transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        surface === "dark" ? "bg-teal-ui-dark focus-visible:outline-teal-dark" : "bg-teal hover:shadow-teal focus-visible:outline-teal",
      )}
    >
      {texto}
      <span className="sr-only"> ({nuevaPestana})</span>
    </a>
  )
}
