import type { Metadata } from "next"
import { lang } from "next/root-params"
import { Historia } from "@/components/cerebro-historia/historia"
import { buildMetadata } from "@/lib/metadata"
import { presentacion } from "@/content/presentacion"
import type { Locale } from "@/lib/i18n"

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await lang()) as Locale
  return buildMetadata("/central-ia/presentacion", locale, { noindex: true })
}

/**
 * Presentación de Central IA en una página, para dejar por link en el seguimiento del outreach. Cuenta la historia
 * del cerebro con el mismo motor que las presentaciones por cuenta, y cierra ofreciendo una conversación con una
 * presentación adaptada a la empresa.
 */
export default async function PresentacionPage() {
  const locale = (await lang()) as Locale
  return (
    <main>
      <Historia p={presentacion[locale]} />
    </main>
  )
}
