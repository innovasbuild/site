import { Cierre } from "@/components/plan/cierre"
import { Empresa } from "@/components/plan/empresa"
import { Industria } from "@/components/plan/industria"
import { Meses } from "@/components/plan/meses"
import { Oportunidades } from "@/components/plan/oportunidades"
import { Portada } from "@/components/plan/portada"
import { Primera } from "@/components/plan/primera"
import { Semana } from "@/components/plan/semana"
import { VistaPlan } from "@/components/plan/vista-plan"
import type { PlanCuenta } from "@/lib/plan-schema"

/**
 * El plan que sale del quiz (contrato 2). Los textos de la empresa llegan de la plataforma como texto plano y se muestran
 * así; los fijos salen de content/plan. Los textos ajenos pueden traer palabras larguísimas: se cortan donde haga falta.
 * Con movimiento reducido, PosterHeading deja sus palabras en opacidad 0 (el HTML del servidor llega así): acá se muestran.
 */
export function Plan({ p }: { p: PlanCuenta }) {
  return (
    <div className="[overflow-wrap:anywhere] motion-reduce:[&_h2_span]:opacity-100! motion-reduce:[&_h2_span]:transform-none!">
      <VistaPlan />
      <Portada p={p} />
      <Industria p={p} />
      <Empresa p={p} />
      <Oportunidades p={p} />
      <Primera p={p} />
      <Meses p={p} />
      <Semana p={p} />
      <Cierre p={p} />
    </div>
  )
}
