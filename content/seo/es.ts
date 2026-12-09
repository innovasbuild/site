import type { RouteKey } from "@/lib/i18n"
import type { SeoMeta } from "../types"

export const seo: Record<RouteKey, SeoMeta> = {
  "/": {
    title: "Implementar IA en tu empresa, con permisos | Central IA",
    description:
      "Ordenamos los criterios con los que decide tu gente, los conectamos a tus sistemas y construimos los agentes que hacen el trabajo repetitivo, con permisos.",
  },
  "/central-ia": {
    title: "Central IA: gobernanza de IA para empresas | INNOV.AS",
    description:
      "Los criterios de la empresa, sus agentes y sus herramientas en un solo lugar, con permisos por persona. Se usa desde la plataforma, Claude o ChatGPT.",
  },
  "/central-ia/presentacion": {
    title: "Presentación de Central IA | INNOV.AS",
    description:
      "Central IA en una página: los criterios, los agentes y las herramientas de la empresa con un mismo modelo de permisos, y el equipo que la implementa por olas.",
  },
  "/servicios": {
    title: "Cómo implementar IA en una empresa, por olas | INNOV.AS",
    description:
      "Escribimos con tu gente los criterios con los que decide, ordenamos los datos y construimos los agentes, por olas de tres meses.",
  },
  "/precios": {
    title: "Precios de Central IA: gratis por tres meses | INNOV.AS",
    description:
      "Central IA es gratis por tres meses, hasta 3 usuarios y 5 skills. El plan Equipo cuesta USD 10 por usuario por mes, y el plan Empresa se implementa a medida con nuestro equipo.",
  },
  "/proyectos": {
    title: "Proyectos a medida: plataformas, datos y software | INNOV.AS",
    description:
      "El mismo equipo que implementa Central IA construye plataformas de datos y software a medida, del descubrimiento a la operación continua.",
  },
  "/blog": {
    title: "Blog: IA aplicada por rubro | INNOV.AS",
    description:
      "Dónde la inteligencia artificial rinde en cada rubro: agroindustria, industria, seguros, distribución y más, escrito desde la operación.",
  },
  "/industrias": {
    title: "IA por industria: dónde rinde en cada rubro | INNOV.AS",
    description:
      "Dónde la inteligencia artificial rinde en cada industria: qué procesos conviene automatizar primero y qué criterio hace falta para que funcione en la operación.",
  },
  "/nosotros": {
    title: "Nosotros | INNOV.AS",
    description:
      "25 años transformando más de 150 organizaciones en 14 países. De esa experiencia sale Central IA y el equipo que la implementa.",
  },
  "/contacto": {
    title: "Contacto: empecemos por conversar | INNOV.AS",
    description:
      "Escríbenos o agenda una charla de orientación de 30 minutos, sin costo: cómo es trabajar con IA coordinada y con gobernanza, con ejemplos de tu empresa.",
  },
  "/informe": {
    title: "Informe de oportunidades con IA para tu empresa | INNOV.AS",
    description:
      "Una aproximación inicial a las oportunidades de IA en tu empresa: los dolores de tu rubro, qué tareas automatizar y cómo se vería con Central IA.",
  },
  "/informe/generar": {
    title: "Generando tu informe de oportunidades | INNOV.AS",
    description: "Estamos armando tu informe de oportunidades. Te llega también por mail.",
    noindex: true,
  },
  "/privacidad": {
    title: "Política de Privacidad | INNOV.AS",
    description: "Cómo INNOV.AS recopila, usa y protege los datos personales de clientes y usuarios de sus servicios.",
  },
  "/terminos": {
    title: "Términos y Condiciones | INNOV.AS",
    description: "Términos y condiciones de uso de los servicios de INNOV.AS. Condiciones de contratación, responsabilidades y obligaciones de las partes.",
  },
}
