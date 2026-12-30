"use server"

import { checkBotId } from "botid/server"
import { contactoFormSchema, informe, informeFormSchema, type InformeFormValues } from "@/content/informe"
import { quiz } from "@/content/quiz"
import { isLocale, type Locale } from "@/lib/i18n"
import { armarPedido, solicitarInforme, solicitarPlan, type ErrorSolicitud } from "@/lib/informe-remoto"

export type ResultadoInforme = { ok: true } | { ok: false; campo?: "email"; mensaje: string }

type Mensajes = Record<"emailGratuito" | "emailOtroDominio" | "revisar" | "generico", string>

const resultadoDe = (respuesta: { ok: true } | { ok: false; error: ErrorSolicitud }, m: Mensajes): ResultadoInforme => {
  if (respuesta.ok) return { ok: true }
  switch (respuesta.error) {
    case "free_email":
      return { ok: false, campo: "email", mensaje: m.emailGratuito }
    case "domain_mismatch":
      return { ok: false, campo: "email", mensaje: m.emailOtroDominio }
    case "invalid":
      return { ok: false, mensaje: m.revisar }
    default:
      return { ok: false, mensaje: m.generico }
  }
}

/**
 * Manda el pedido del informe a la plataforma. Primero descarta bots con BotID y vuelve a validar en el servidor:
 * la acción es un endpoint público. Nunca loguea el email ni el pedido.
 */
export async function enviarInforme(values: InformeFormValues, locale: Locale): Promise<ResultadoInforme> {
  const idioma: Locale = isLocale(locale) ? locale : "es"
  const m = informe[idioma].formErrors
  try {
    const verificacion = await checkBotId()
    if (verificacion.isBot) return { ok: false, mensaje: m.generico }

    const datos = informeFormSchema(idioma).safeParse(values)
    if (!datos.success) return { ok: false, mensaje: m.revisar }

    const { nombre, email, empresa, web, rubro, tamano, nota } = datos.data
    const respuesta = await solicitarInforme({
      locale: idioma,
      name: nombre,
      email,
      company: empresa,
      website: web,
      vertical: rubro,
      size: tamano,
      ...(nota ? { note: nota } : {}),
    })
    return resultadoDe(respuesta, m)
  } catch (error) {
    // Solo el nombre del error: nunca los datos del pedido.
    console.error(`informe: falló el envío (${error instanceof Error ? error.name : "error"})`)
    return { ok: false, mensaje: m.generico }
  }
}

/**
 * Manda el quiz a la plataforma. Todo lo que recibe puede venir de cualquiera: primero BotID y después se valida de nuevo.
 * El nivel no viaja. Nunca loguea el contacto ni las respuestas.
 */
export async function enviarQuiz(input: { respuestas: unknown; contacto: unknown; link: unknown }, locale: Locale): Promise<ResultadoInforme> {
  const idioma: Locale = isLocale(locale) ? locale : "es"
  const m = quiz[idioma].errores
  try {
    const verificacion = await checkBotId()
    if (verificacion.isBot) return { ok: false, mensaje: m.generico }

    const contacto = contactoFormSchema(idioma).safeParse(input.contacto)
    const pedido = contacto.success ? armarPedido(input.respuestas, contacto.data, input.link, idioma) : null
    if (!pedido) return { ok: false, mensaje: m.revisar }
    return resultadoDe(await solicitarPlan(pedido), m)
  } catch (error) {
    // Solo el nombre del error: nunca los datos del pedido.
    console.error(`quiz: falló el envío (${error instanceof Error ? error.name : "error"})`)
    return { ok: false, mensaje: m.generico }
  }
}
