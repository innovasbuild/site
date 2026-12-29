import type { Metadata } from "next"
import { cuentas } from "@/content/cuentas"
import { Presentacion, metadataPresentacion, resolverPresentacion } from "./presentacion"

/**
 * Presentación por cuenta: la historia del cerebro contada para una empresa puntual, para mandar por link.
 * Una sola versión, en el idioma de la cuenta y con el marco del sitio en ese idioma: las cuentas en inglés se sirven
 * bajo /en/ai-central/overview/<slug>. Fuera de los buscadores.
 *
 * Las cuentas en archivo (content/cuentas) se prerenderizan y ganan siempre. Cualquier otro slug se busca en la
 * plataforma al pedirlo, solo si está publicada, y queda en caché (ISR, se revalida a los 60 s, lo marca el fetch).
 * La plataforma publica acá dos cosas: presentaciones y los planes que salen del quiz (components/plan).
 */
export const dynamicParams = true

// Se generan para los dos idiomas: el proxy solo enruta la del idioma de la cuenta y la otra responde 404.
export function generateStaticParams() {
  return Object.keys(cuentas).map((cuenta) => ({ cuenta }))
}

type Props = { params: Promise<{ lang: string; cuenta: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, cuenta } = await params
  return metadataPresentacion(await resolverPresentacion(lang, cuenta))
}

export default async function PresentacionCuentaPage({ params }: Props) {
  const { lang, cuenta } = await params
  return <Presentacion {...await resolverPresentacion(lang, cuenta)} />
}
