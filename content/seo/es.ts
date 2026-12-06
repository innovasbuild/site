import type { RouteKey } from "@/lib/i18n"
import type { SeoMeta } from "../types"

export const seo: Record<RouteKey, SeoMeta> = {
  "/": {
    title: "Empresa Coordinada con AI | INNOV.AS",
    description:
      "Ordenamos el conocimiento y los datos de tu empresa y construimos los agentes que hacen el trabajo que se repite, sobre Central IA, nuestra plataforma, con permisos sobre quién accede a qué.",
  },
  "/central-ia": {
    title: "Central IA: tu gente, tus agentes y tus herramientas, con permisos | INNOV.AS",
    description:
      "El conocimiento de la empresa, sus agentes y sus herramientas en un solo lugar, con permisos por persona. Se usa desde la plataforma o desde Claude y ChatGPT.",
  },
  "/central-ia/presentacion": {
    title: "Presentación de Central IA | INNOV.AS",
    description:
      "La presentación de Central IA en una página: el conocimiento, los agentes y las herramientas de la empresa con un mismo modelo de permisos, y el equipo que la implementa ola por ola.",
  },
  "/servicios": {
    title: "Servicios: un equipo que implementa la IA de tu empresa de punta a punta | INNOV.AS",
    description:
      "Relevamos cómo trabaja tu empresa, ordenamos lo que sabe, construimos los agentes y los operamos contigo, por olas de tres meses con algo funcionando al final de cada una.",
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
  "/privacidad": {
    title: "Política de Privacidad | INNOV.AS",
    description: "Cómo INNOV.AS recopila, usa y protege los datos personales de clientes y usuarios de sus servicios.",
  },
  "/terminos": {
    title: "Términos y Condiciones | INNOV.AS",
    description: "Términos y condiciones de uso de los servicios de INNOV.AS. Condiciones de contratación, responsabilidades y obligaciones de las partes.",
  },
}
