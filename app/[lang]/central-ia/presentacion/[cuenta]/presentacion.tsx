import type { Metadata } from "next"
import { notFound, redirect } from "next/navigation"
import { cache } from "react"
import { Historia } from "@/components/cerebro-historia/historia"
import { cuentas } from "@/content/cuentas"
import type { PresentacionCuenta } from "@/content/cuentas/types"
import { pathFor } from "@/lib/i18n"
import { fetchPaginaCuentaRemota } from "@/lib/paginas-cuenta-remotas"

// Lo comparten page.tsx (publicadas, ISR) y vista/page.tsx (borradores con ?vista=, dinámica).

// generateMetadata y la página piden lo mismo en el mismo request: una sola lectura.
const leerRemota = cache((slug: string, vista: string | undefined) => fetchPaginaCuentaRemota(slug, { vista }))

function urlPublica(p: PresentacionCuenta): string {
  return `${pathFor("/central-ia/presentacion", p.idioma)}/${p.slug}`
}

/**
 * La presentación a mostrar para (lang, cuenta). Una cuenta en archivo gana siempre y no mira vista. Una página de la
 * plataforma en inglés pedida en español redirige a su URL en inglés (conservando vista); una en español pedida en
 * inglés no existe.
 */
export async function resolverPresentacion(lang: string, cuenta: string, vista?: string): Promise<PresentacionCuenta> {
  const local = cuentas[cuenta]
  if (local) {
    if (lang !== local.idioma) notFound()
    return local
  }
  const p = await leerRemota(cuenta, vista)
  if (!p || p.slug !== cuenta) notFound()
  if (lang === p.idioma) return p
  if (lang === "es" && p.idioma === "en") {
    redirect(urlPublica(p) + (vista ? `?vista=${encodeURIComponent(vista)}` : ""))
  }
  notFound()
}

export function metadataPresentacion(p: PresentacionCuenta): Metadata {
  const url = urlPublica(p)
  return {
    title: p.meta.titulo,
    description: p.meta.descripcion,
    alternates: { canonical: url },
    openGraph: { title: p.meta.titulo, description: p.meta.descripcion, url, siteName: "INNOV.AS", type: "website" },
    robots: { index: false, follow: false },
  }
}

export function Presentacion({ p }: { p: PresentacionCuenta }) {
  return (
    <main lang={p.idioma}>
      <Historia p={p} />
    </main>
  )
}
