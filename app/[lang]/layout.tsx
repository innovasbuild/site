import type { Metadata } from "next"
import { buildMetadata } from "@/lib/metadata"
import { lang } from "next/root-params"
import type { Locale } from "@/lib/i18n"
import { localeOrNotFound } from "@/lib/locale"
import { SiteShell } from "../site-shell"

// Sin dynamicParams = false: Next 16 lo aplica a toda la ruta y bloquearía las páginas de cuenta de la plataforma
// (presentacion/[cuenta] genera slugs al pedirlos). Los idiomas se limitan acá.
async function locale(): Promise<Locale> {
  return localeOrNotFound(await lang())
}

export function generateStaticParams() {
  return [{ lang: "es" }, { lang: "en" }]
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL("https://innov.as"),
    ...buildMetadata("/", await locale()),
    generator: "v0.app",
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <SiteShell locale={await locale()}>{children}</SiteShell>
}
