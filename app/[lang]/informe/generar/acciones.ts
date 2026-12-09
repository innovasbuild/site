"use server"

import { cookies } from "next/headers"
import { arrancarInforme, COOKIE_ID, COOKIE_TOKEN, ID_MAX_AGE, type ResultadoArranque } from "@/lib/informe-flujo"
import { confirmarInforme, estadoInforme, type EstadoInforme } from "@/lib/informe-remoto"

export type ResultadoArrancar = { ok: true } | { ok: false; error: Exclude<ResultadoArranque, { id: string }>["error"] }

/**
 * Arranca el informe con el token que dejó el link del mail (o retoma el que ya arrancó). Con el id guardado borra el
 * token. Si la plataforma no responde, el token queda para reintentar: el canje es idempotente. Nunca loguea el token.
 */
export async function arrancar(): Promise<ResultadoArrancar> {
  try {
    const jar = await cookies()
    const r = await arrancarInforme({
      token: jar.get(COOKIE_TOKEN)?.value ?? null,
      id: jar.get(COOKIE_ID)?.value ?? null,
      confirmar: (token) => confirmarInforme(token),
    })
    if ("id" in r) {
      jar.set(COOKIE_ID, r.id, { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: ID_MAX_AGE })
      jar.delete(COOKIE_TOKEN)
      return { ok: true }
    }
    // Un token inválido o vencido no sirve para reintentar.
    if (r.error === "link_usado") jar.delete(COOKIE_TOKEN)
    return { ok: false, error: r.error }
  } catch (error) {
    console.error(`informe: falló el arranque (${error instanceof Error ? error.name : "error"})`)
    return { ok: false, error: "unavailable" }
  }
}

/** Estado del informe guardado en la cookie, o null si no hay o la plataforma no responde. */
export async function consultar(): Promise<EstadoInforme | null> {
  try {
    const id = (await cookies()).get(COOKIE_ID)?.value
    return id ? await estadoInforme(id) : null
  } catch (error) {
    console.error(`informe: falló la consulta (${error instanceof Error ? error.name : "error"})`)
    return null
  }
}
