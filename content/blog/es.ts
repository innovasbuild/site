import type { Vertical } from "@/lib/blog-schema"

export const indice = {
  titulo: "Blog",
  bajada: "Dónde la inteligencia artificial rinde en cada rubro, escrito desde la operación y no desde la teoría.",
  todos: "Todos",
  vacio: "Estamos preparando las primeras notas. Vuelve pronto.",
}

export const verticales: Record<Vertical, { rotulo: string; intro: string }> = {
  "agroindustria-granos": {
    rotulo: "Agroindustria y granos",
    intro:
      "La oportunidad está en las tareas que hoy viven en planillas, mensajes y llamadas: cotizaciones, logística de cosecha, trazabilidad y atención a productores. Un asistente digital las toma sin cambiar los sistemas que ya funcionan.",
  },
  "industria-manufacturera": {
    rotulo: "Industria manufacturera",
    intro:
      "Planta, compras y calidad generan información que casi nunca llega a tiempo a quien decide. La IA ordena esos datos y automatiza el seguimiento de pedidos, proveedores y no conformidades.",
  },
  "servicios-profesionales": {
    rotulo: "Servicios profesionales",
    intro:
      "El conocimiento del estudio o la consultora se reparte entre documentos, correos y la memoria de cada persona. Un brain digital lo reúne y lo deja disponible para responder, preparar propuestas y entregar más rápido.",
  },
  seguros: {
    rotulo: "Seguros",
    intro:
      "Cotizar, emitir, renovar y gestionar siniestros implica mucha lectura de documentos y mucha coordinación. Los asistentes digitales resuelven esas tareas repetitivas y dejan al equipo el criterio y la relación con el cliente.",
  },
  "distribucion-mayorista": {
    rotulo: "Distribución mayorista",
    intro:
      "Pedidos por WhatsApp, listas de precios cambiantes y cobranzas dispersas piden atención constante. Un bot de ventas y administración atiende esos flujos con la información del negocio al día.",
  },
  "retail-alimenticio": {
    rotulo: "Retail alimenticio",
    intro:
      "Reposición, promociones, consultas de clientes y control de sucursales se repiten todos los días. La IA los vuelve procesos medibles y libera a los equipos de tienda para atender mejor.",
  },
  transversal: {
    rotulo: "Transversal",
    intro:
      "Piezas que cruzan rubros: cómo se organiza el conocimiento de una empresa, cómo se implementa un asistente digital y qué cambia en el trabajo diario cuando un equipo cuenta con uno.",
  },
}

export const articulo = {
  volver: "Volver al blog",
  publicado: "Publicado el",
  ctaTitulo: "¿Quieres ver esto en tu operación?",
  ctaTexto: "Cuéntanos tu caso y te mostramos cómo lo resolvería un asistente digital con el conocimiento de tu empresa.",
  ctaBoton: "Hablemos",
}
