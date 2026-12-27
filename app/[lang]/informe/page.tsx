import type { Metadata } from "next"
import { ArrowList } from "@/components/arrow-list"
import { HeroFormulario } from "@/components/hero-formulario"
import { InformeForm } from "@/components/informe-form"
import { buildMetadata } from "@/lib/metadata"
import { informe } from "@/content/informe"
import { imagenes } from "@/content/imagenes"
import { lang } from "next/root-params"
import { localeOrNotFound } from "@/lib/locale"

export async function generateMetadata(): Promise<Metadata> {
  const locale = localeOrNotFound(await lang())
  // El link puede traer un código de la empresa: a la página siguiente viaja solo el origen.
  return { ...buildMetadata("/informe", locale), referrer: "strict-origin" }
}

export default async function InformePage() {
  const locale = localeOrNotFound(await lang())
  const { hero, incluye, formTitle } = informe[locale]
  return (
    <main>
      <HeroFormulario
        eyebrow={hero.eyebrow}
        title={hero.title}
        accent={hero.accent}
        subhead={hero.subhead}
        foto={imagenes[locale].imagenes.rolesTuLado}
        formTitle={formTitle}
        aside={
          <>
            <p className="font-mono text-xs tracking-wider text-teal-dark uppercase">{`// ${incluye.kicker}`}</p>
            <ArrowList items={incluye.items} surface="dark" className="mt-5" />
            <p className="mt-6 font-medium text-paper">{incluye.aclaracion}</p>
          </>
        }
      >
        <InformeForm />
      </HeroFormulario>
    </main>
  )
}
