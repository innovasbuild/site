import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Historia } from "@/components/cerebro-historia/historia"
import { cuentas } from "@/content/cuentas"

/**
 * Presentación por cuenta: la historia del cerebro contada para una empresa puntual, para mandar por link.
 * Una sola versión, en el idioma de la cuenta, bajo la ruta en español. Fuera de los buscadores.
 */
export const dynamicParams = false

// Se generan para los dos idiomas: el proxy solo enruta la versión en español y la otra responde 404.
export function generateStaticParams() {
  return Object.keys(cuentas).map((cuenta) => ({ cuenta }))
}

type Props = { params: Promise<{ lang: string; cuenta: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = cuentas[(await params).cuenta]
  if (!p) return {}
  const url = `/central-ia/presentacion/${p.slug}`
  return {
    title: p.meta.titulo,
    description: p.meta.descripcion,
    alternates: { canonical: url },
    openGraph: { title: p.meta.titulo, description: p.meta.descripcion, url, siteName: "INNOV.AS", type: "website" },
    robots: { index: false, follow: false },
  }
}

export default async function PresentacionCuentaPage({ params }: Props) {
  const { lang, cuenta } = await params
  const p = cuentas[cuenta]
  if (!p || lang !== "es") notFound()
  return (
    <main lang={p.idioma}>
      <Historia p={p} />
    </main>
  )
}
