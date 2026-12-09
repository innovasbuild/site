import type { Metadata } from "next"
import { InformeGenerando } from "@/components/informe-generando"
import { buildMetadata } from "@/lib/metadata"
import { lang } from "next/root-params"
import { localeOrNotFound } from "@/lib/locale"

// noindex y fuera del sitemap: lo fija content/seo para /informe/generar.
export async function generateMetadata(): Promise<Metadata> {
  const locale = localeOrNotFound(await lang())
  return buildMetadata("/informe/generar", locale)
}

export default async function GenerarInformePage() {
  localeOrNotFound(await lang())
  return (
    <main>
      <InformeGenerando />
    </main>
  )
}
