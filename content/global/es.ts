import type { Cta, FooterColumn, NavLink } from "../types"
import { signupHref } from "../shared"
import { enlaceQuiz } from "@/lib/enlace-quiz"

export const navLinks: NavLink[] = [
  { label: "Servicios", href: "/servicios" },
  { label: "Central IA", href: "/central-ia" },
  { label: "Nosotros", href: "/nosotros" },
]

/** CTA principal del sitio: el alta en la app. */
export const primaryCta: Cta = { label: "Empieza ahora", href: signupHref("gratis") }
export const primaryCtaNote = "Creas la cuenta de tu empresa en minutos, sin instalar nada."

/** Nota bajo "Empezá ahora" en los heros y cierres: mientras el alta no está abierta, el botón lleva a la conversación con el equipo. */
export const conversationCtaNote = "30 minutos con el equipo que después implementa."

/** La misma nota en los cierres con dos botones: aclara que los 30 minutos son de la reunión, no del diagnóstico. */
export const meetingCtaNote = "La reunión es de 30 minutos, con el equipo que después implementa."

/** Botón secundario de los cierres: el quiz de diagnóstico. */
export const quizCta: Cta = { label: "Haz el diagnóstico gratis", href: enlaceQuiz("es", { origen: "sitio" }) }

export const navCta: Cta = primaryCta

export const footerColumns: FooterColumn[] = [
  {},
  {
    heading: "Sitemap",
    links: [
      { label: "Central IA", href: "/central-ia" },
      { label: "Servicios", href: "/servicios" },
      { label: "Industrias", href: "/industrias" },
      { label: "Proyectos a medida", href: "/proyectos" },
    ],
  },
]

export const footerInstitutional = {
  name: "INNOV.AS",
  description:
    "INNOV.AS ofrece Central IA, la plataforma que ordena la adopción de IA en la empresa, y el equipo que la implementa. Buenos Aires, Argentina.",
}

export const footerContactLinks: NavLink[] = [
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
]

export const footerLegal = "© 2026 INNOV.AS. Todos los derechos reservados."

export const globalMicrocopy = {
  submitButton: "Enviar",
  submitSuccess: "Recibimos tus datos. Te escribimos dentro de las próximas 24 horas hábiles para coordinar la conversación.",
  submitError: "No pudimos enviar el formulario. Prueba de nuevo o escríbenos a hola@innov.as.",
}

export const notFoundContent = {
  message: "Esta página no existe. Pero tu próxima oportunidad de automatización seguro que sí.",
  cta: { label: "Volver al inicio", href: "/" } as Cta,
}

/** Página de error (app/global-error.tsx): vale para cualquier página que falle, así que no dice cuál. */
export const errorContent = {
  eyebrow: "// error",
  titulo: "No pudimos mostrar esta página",
  acento: "esta página",
  texto: "Es un problema nuestro y suele resolverse en unos minutos. Prueba de nuevo o escríbenos y te ayudamos.",
  reintentar: "Probar de nuevo",
  contacto: { label: "Escribirnos", href: "/contacto" } as Cta,
}

/** Etiqueta accesible del selector de idioma. */
export const languageSwitchLabel = "Cambiar idioma"

/** Textos fijos de la barra y el pie. */
export const chrome = {
  openMenu: "Abrir menú",
  contactHeading: "Contacto",
  privacy: "Privacidad",
  terms: "Términos y Condiciones",
}

/** Etiquetas de la versión Markdown del home y del 404 que ven los agentes. */
export const markdown = {
  deliverable: "Entrega",
  moreInfo: "Más información",
  links: {
    aiCentral: "Central IA",
    services: "Servicios",
    projects: "Proyectos a medida",
    about: "Nosotros",
    contact: "Contacto",
    llms: "Índice para agentes (llms.txt)",
    sitemap: "Mapa del sitio (sitemap.xml)",
    home: "Inicio",
  },
  llmsPath: "/llms.txt",
  notFoundTitle: "404: página no encontrada",
  notFoundBody: "La ruta `{path}` no existe en innov.as.",
  notFoundNext: "Para seguir:",
}

/** Datos de schema.org (lib/schema.ts). */
export const schemaText = {
  areaServed: "Latinoamérica",
  serviceCatalogName: "Proyectos a medida de INNOV.AS",
}
