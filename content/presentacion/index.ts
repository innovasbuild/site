import type { Locale } from "@/lib/i18n"
import type { PresentacionCuenta } from "../cuentas/types"
import { historia as es } from "./es"
import { historia as en } from "./en"

/** La presentación de Central IA para cualquier empresa, contada con el motor de las presentaciones por cuenta. */
export const presentacion: Record<Locale, PresentacionCuenta> = { es, en }
