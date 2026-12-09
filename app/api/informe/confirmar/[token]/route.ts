import type { NextRequest } from "next/server"
import { destinoDelLink } from "@/lib/informe-flujo"

/**
 * Link del mail de confirmación. Es un route handler, sin layout ni scripts de seguimiento: guarda el token en una
 * cookie httpOnly y redirige (303) a la espera, sin el token en la URL. No confirma nada ni loguea el token: un GET
 * de un escáner de mail no gasta el pedido. El canje lo hace la espera con una server action.
 */
export async function GET(request: NextRequest, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params
  const { cookie, location } = destinoDelLink(token, request.nextUrl.searchParams.get("lang"))
  const headers = new Headers({
    Location: location,
    "Cache-Control": "no-store",
    "Referrer-Policy": "no-referrer",
    "X-Robots-Tag": "noindex, nofollow",
  })
  if (cookie) headers.set("Set-Cookie", cookie)
  return new Response(null, { status: 303, headers })
}
