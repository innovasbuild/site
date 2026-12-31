import { TarjetasDatos } from "@/components/datos/tarjetas"
import { PageSection } from "@/components/page-section"
import type { PaginaIndustria, UiIndustrias } from "@/content/industrias"
import type { Locale } from "@/lib/i18n"

interface Props {
  p: PaginaIndustria
  datos: NonNullable<PaginaIndustria["datos"]>
  ui: UiIndustrias
  idioma: Locale
  index: string
}

/** Cómo se usa la IA en el rubro: las mismas tarjetas con fuente que muestra el plan. */
export function Datos({ p, datos, ui, idioma, index }: Props) {
  return (
    <PageSection kicker={{ index, label: p.nombre }} posterTitle={ui.datosTitulo} soft width="lg">
      <div className="mt-10">
        <TarjetasDatos datos={datos} idioma={idioma} fuente={ui.fuente} nuevaPestana={ui.nuevaPestana} nivel={3} />
      </div>
    </PageSection>
  )
}
