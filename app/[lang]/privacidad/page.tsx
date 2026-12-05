import type { Metadata } from "next"
import { LegalDocumentPage } from "@/components/legal-document"
import { legal } from "@/content/legal"
import { buildMetadata } from "@/lib/metadata"
import { lang } from "next/root-params"
import { localeOrNotFound } from "@/lib/locale"

export async function generateMetadata(): Promise<Metadata> {
  const locale = localeOrNotFound(await lang())
  return buildMetadata("/privacidad", locale)
}

export default async function PrivacidadPage() {
  const locale = localeOrNotFound(await lang())
  return <LegalDocumentPage locale={locale} doc={legal[locale].privacidad} other="/terminos" />
}
