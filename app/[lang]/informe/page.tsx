import type { Metadata } from "next"
import { Quiz } from "@/components/quiz/quiz"
import { buildMetadata } from "@/lib/metadata"
import { lang } from "next/root-params"
import { localeOrNotFound } from "@/lib/locale"

export async function generateMetadata(): Promise<Metadata> {
  const locale = localeOrNotFound(await lang())
  // El link puede traer un código de la empresa: a la página siguiente viaja solo el origen.
  return { ...buildMetadata("/informe", locale), referrer: "strict-origin" }
}

export default async function InformePage() {
  localeOrNotFound(await lang())
  return (
    <main>
      <Quiz />
    </main>
  )
}
