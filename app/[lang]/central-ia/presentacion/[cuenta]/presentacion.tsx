import type { Metadata } from "next"
import { notFound, redirect } from "next/navigation"
import { cache } from "react"
import { Historia } from "@/components/cerebro-historia/historia"
import { PermitirHubspot } from "@/components/permitir-hubspot"
import { Plan } from "@/components/plan/plan"
import { cuentas } from "@/content/cuentas"
import { plan } from "@/content/plan"
import { pathFor } from "@/lib/i18n"
import { fetchPaginaCuentaRemota, type PaginaRemota } from "@/lib/paginas-cuenta-remotas"

// generateMetadata y la página piden lo mismo en el mismo request: una sola lectura.
const leerRemota = cache((slug: string) => fetchPaginaCuentaRemota(slug))

function urlPublica(p: PaginaRemota["p"]): string {
  return `${pathFor("/central-ia/presentacion", p.idioma)}/${p.slug}`
}

/**
 * La página a mostrar para (lang, cuenta). Una cuenta en archivo gana siempre. Una página de la plataforma en
 * inglés pedida en español redirige a su URL en inglés; una en español pedida en inglés no existe.
 */
export async function resolverPresentacion(lang: string, cuenta: string): Promise<PaginaRemota> {
  const local = cuentas[cuenta]
  if (local) {
    if (lang !== local.idioma) notFound()
    return { tipo: "presentacion", p: local }
  }
  const pagina = await leerRemota(cuenta)
  if (!pagina) notFound()
  const { p } = pagina
  if (lang === p.idioma) return pagina
  if (lang === "es" && p.idioma === "en") redirect(urlPublica(p))
  notFound()
}

export function metadataPresentacion({ tipo, p }: PaginaRemota): Metadata {
  const url = urlPublica(p)
  const { titulo, descripcion } = tipo === "plan" ? plan[p.idioma].meta(p.cuenta) : p.meta
  return {
    title: titulo,
    description: descripcion,
    alternates: { canonical: url },
    openGraph: { title: titulo, description: descripcion, url, siteName: "INNOV.AS", type: "website" },
    // Sin esto se hereda la tarjeta de la home. Mismos textos que openGraph, y sin imagen: no hay una propia.
    twitter: { card: "summary", title: titulo, description: descripcion, images: [] },
    robots: { index: false, follow: false },
    // La dirección lleva la empresa y el código: a la página siguiente, también de este sitio, viaja solo el origen.
    referrer: "strict-origin",
  }
}

export function Presentacion({ tipo, p }: PaginaRemota) {
  return (
    <main lang={p.idioma}>
      {tipo === "plan" ? (
        <Plan p={p} />
      ) : (
        <>
          <Historia p={p} />
          <PermitirHubspot />
        </>
      )}
    </main>
  )
}
