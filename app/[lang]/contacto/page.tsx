import type { Metadata } from "next"
import { HeroFormulario } from "@/components/hero-formulario"
import { ContactForm } from "@/components/contact-form"
import { OrientationCard } from "@/components/orientation-card"
import { buildMetadata } from "@/lib/metadata"
import { contacto } from "@/content/contacto"
import { imagenes } from "@/content/imagenes"
import { lang } from "next/root-params"
import { localeOrNotFound } from "@/lib/locale"

export async function generateMetadata(): Promise<Metadata> {
  const locale = localeOrNotFound(await lang())
  return buildMetadata("/contacto", locale)
}

export default async function ContactoPage() {
  const locale = localeOrNotFound(await lang())
  const { hero, formTitle } = contacto[locale]
  return (
    <main>
      <HeroFormulario
        eyebrow={hero.eyebrow}
        title={hero.title}
        accent={hero.accent}
        subhead={hero.subhead}
        foto={imagenes[locale].imagenes.centralIaHero}
        formTitle={formTitle}
        aside={<OrientationCard />}
      >
        <ContactForm />
      </HeroFormulario>
    </main>
  )
}
