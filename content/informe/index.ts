// Con extensiones .ts y sin alias "@/": así los tests cargan el esquema directo con node.
import { z } from "zod"
import type { Locale } from "../../lib/i18n.ts"
import { quiz } from "../quiz/index.ts"
import type { Widen } from "../types.ts"
import * as es from "./es.ts"
import * as en from "./en.ts"

export const informe = { es, en } satisfies Record<Locale, Widen<typeof es>>

/** Valores de rubro que acepta la plataforma: los 6 verticales del blog sin transversal, más otro. */
export const RUBROS = [
  "agroindustria-granos",
  "industria-manufacturera",
  "servicios-profesionales",
  "seguros",
  "distribucion-mayorista",
  "retail-alimenticio",
  "otro",
] as const

// Reglas de la plataforma (agents: lib/opportunity-reports/contract.ts), para no caer en su 400 genérico.
// El nombre y la empresa van en el mail de confirmación: sin links, direcciones ni etiquetas.
const SIN_LINKS = /:\/\/|www\.|[@<>]/i
const UN_EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/
const SEPARADORES = /[\s,;]/

const CON_ESQUEMA = /^[a-z][a-z0-9+.-]*:\/\//i
const DOMINIO = /^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i

/** Una web sin esquema ("acme.com.ar", "www.acme.com") se toma como https. */
export const normalizarWeb = (valor: string) => (valor === "" || CON_ESQUEMA.test(valor) ? valor : `https://${valor}`)

const esUrlHttp = (valor: string) => {
  try {
    const { protocol, hostname } = new URL(valor)
    return (protocol === "http:" || protocol === "https:") && DOMINIO.test(hostname)
  } catch {
    return false
  }
}

type Mensajes = typeof es.formErrors

const crearContacto = (m: Pick<Mensajes, keyof Mensajes & `${"nombre" | "email" | "empresa" | "web"}${string}`>) =>
  z.object({
    nombre: z
      .string()
      .trim()
      .min(1, m.nombreRequerido)
      .max(80, m.nombreLargo)
      .refine((v) => !SIN_LINKS.test(v), m.nombreSinLinks),
    email: z
      .string()
      .trim()
      .max(254, m.emailLargo)
      .refine((v) => !SEPARADORES.test(v), m.emailUnico)
      .refine((v) => SEPARADORES.test(v) || UN_EMAIL.test(v), m.emailInvalido),
    empresa: z
      .string()
      .trim()
      .min(1, m.empresaRequerida)
      .max(120, m.empresaLarga)
      .refine((v) => !SIN_LINKS.test(v), m.empresaSinLinks),
    web: z
      .string()
      .trim()
      .min(1, m.webRequerida)
      .transform(normalizarWeb)
      // Después de completar el esquema: la plataforma mide lo que viaja.
      .refine((v) => v.length <= 300, m.webLarga)
      .refine((v) => v === "" || /^https?:\/\//i.test(v), m.webHttp)
      .refine((v) => !/^https?:\/\//i.test(v) || esUrlHttp(v), m.webInvalida),
  })

const crearEsquema = (m: Mensajes) =>
  crearContacto(m).extend({
    rubro: z.enum(RUBROS, { errorMap: () => ({ message: m.opcionRequerida }) }),
    tamano: z.string().min(1, m.opcionRequerida).max(60, m.opcionRequerida),
    nota: z.string().trim().max(500, m.notaLarga).optional().or(z.literal("")),
  })

export const informeFormSchema = (locale: Locale) => crearEsquema(informe[locale].formErrors)

/** Los datos de contacto del quiz: las mismas reglas, con sus mensajes. */
export const contactoFormSchema = (locale: Locale) => crearContacto(quiz[locale].errores)

export type ContactoValues = z.infer<ReturnType<typeof crearContacto>>

export type InformeFormValues = z.infer<ReturnType<typeof crearEsquema>>
