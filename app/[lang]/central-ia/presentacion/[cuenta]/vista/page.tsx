import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Presentacion, metadataPresentacion, resolverPresentacion } from "../presentacion"

/**
 * Vista previa de una página de cuenta: el proxy reescribe acá las URLs públicas con ?vista=<token>. Se renderiza en
 * cada pedido y el borrador se lee sin caché. Las cuentas en archivo ignoran vista y se ven igual que siempre.
 */
export const dynamic = "force-dynamic"

type Props = {
  params: Promise<{ lang: string; cuenta: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

async function resolver({ params, searchParams }: Props) {
  const { lang, cuenta } = await params
  const { vista } = await searchParams
  if (typeof vista !== "string" || vista === "") notFound()
  return resolverPresentacion(lang, cuenta, vista)
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return metadataPresentacion(await resolver(props))
}

export default async function VistaPresentacionCuentaPage(props: Props) {
  return <Presentacion p={await resolver(props)} />
}
