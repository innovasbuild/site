import type { Vertical } from "../../lib/blog-schema.ts"
import type { DatoIndustria, Grafico } from "../../lib/grafico.ts"
import type { ClaveIndustria } from "../../lib/i18n.ts"
import type { PresentacionCuenta } from "../cuentas/types.ts"

/** Consola de skills de una presentación por cuenta: las páginas de industria usan la misma. */
export type ConsolaCuenta = PresentacionCuenta["consola"]

/** Rótulo obligatorio de la consola en cada idioma: los datos de la consola son inventados. */
export const ROTULO_CONSOLA = {
  es: "Ejemplo ilustrativo · datos inventados",
  en: "Illustrative example · made-up data",
} as const

export type ItemTexto = { titulo: string; texto: string }

/**
 * Una página de industria. Los textos de una industria no llevan cifras: los números viven solo en `consola` (datos
 * inventados) y en `datos` (cada uno con su fuente).
 */
export type PaginaIndustria = {
  clave: ClaveIndustria // = slug español de INDUSTRIAS, igual en es.ts y en.ts
  blog?: Vertical // vertical del hub del blog del mismo rubro
  nombre: string // índice y breadcrumb
  resumen: string // una línea para el índice
  meta: { titulo: string; descripcion: string } // descripción de 150 a 160 caracteres
  h1: string
  respuesta: string // párrafo citable, 2 o 3 frases; no empieza con "IA"/"AI"
  datos?: (DatoIndustria & { grafico: Grafico })[] // 2 a 4, copiados de la ficha del diagnóstico
  dolores: { titulo: string; items: ItemTexto[] } // 4 a 6
  procesos: { titulo: string; bajada?: string; areas: { nombre: string; tareas: string[]; skill: string }[] } // 2 a 5 áreas
  consola: ConsolaCuenta // 3 o 4 skills
  decisiones: {
    titulo: string
    bajada?: string
    rotuloHoy: string
    rotuloCon: string
    items: { titulo: string; hoy: string; con: string }[] // 3 a 5
  }
  implementacion: { titulo: string; texto: string; fases: ItemTexto[] } // 4: Radar, Ola 0, Ola 1, Ola 2
  faq: { titulo: string; items: { pregunta: string; respuesta: string }[] } // 6 a 8
  cierre: { titulo: string; texto: string }
}

export type UiIndustrias = {
  indice: { titulo: string; seccion: string; bajada: string; eyebrow: string }
  breadcrumbInicio: string
  ctaDiagnostico: string
  ctaReunion: string
  verArticulos: string // link de la industria al hub del blog
  verIndustria: string // link del hub del blog a la industria
  datosTitulo: string // título de la sección de datos
  fuente: string // rótulo que antecede a la fuente de un dato
  nuevaPestana: string // aviso para lectores de pantalla en el link de la fuente
  invitacion: { titulo: string; acento: string; texto: string; oportunidades: string } // invitación al quiz a mitad de página
}

export type ContenidoIndustrias = { ui: UiIndustrias; lista: PaginaIndustria[] }
