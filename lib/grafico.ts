// Gráficos de los datos de industria: el esquema y las cuentas, sin dibujar nada.
// Sin alias "@/" ni next/*, para que node --test lo cargue directo.
import { z } from "zod"
import type { Locale } from "./i18n.ts"

// Los largos cuentan caracteres Unicode, como zod 4 en la plataforma. El max() de zod 3 cuenta unidades UTF-16.
export const hasta = (max: number) => z.string().refine((v) => [...v].length <= max, `más de ${max} caracteres`)

const linea = (max: number) => hasta(max).refine((v) => v.length > 0, "vacío")
const valor = z
  .number()
  .min(0)
  .max(100)
  .refine((v) => Math.abs(Math.round(v * 10) - v * 10) < 1e-9, "un decimal como máximo")
const titulo = linea(120)
const punto = z.strictObject({ anio: z.number().int().safe(), valor })

export const FIGURAS = ["persona", "edificio", "escudo", "fabrica", "hospital", "camion", "casco"] as const

/** Cómo se dibuja un gráfico de barras. Sin `dibujo`, son barras. */
export const DIBUJOS = ["pallets", "camiones", "cajas", "contenedores", "torres", "silos", "espigas", "bolsas", "carga", "muro"] as const
const DE_CIEN: readonly string[] = ["carga", "muro"]

/** Cien piezas repartidas en orden: el índice del ítem de cada una. Redondea cada valor al entero más cercano. */
export const piezas = (valores: number[]): number[] => valores.flatMap((v, k) => Array<number>(Math.round(v)).fill(k))

export const graficoSchema = z
  .discriminatedUnion("tipo", [
    z.strictObject({
      tipo: z.literal("barras"),
      titulo,
      items: z
        .array(z.strictObject({ etiqueta: linea(60), valor }))
        .min(2)
        .max(5),
      dibujo: z.enum(DIBUJOS).optional(),
    }),
    z.strictObject({ tipo: z.literal("cambio"), titulo, antes: punto, ahora: punto }),
    z.strictObject({
      tipo: z.literal("proporcion"),
      titulo,
      figura: z.enum(FIGURAS),
      cuenta: z.number().int().min(1),
      de: z.number().int().min(3).max(10),
    }),
  ])
  // Reglas entre campos: van sobre la unión porque discriminatedUnion no admite ramas con refine.
  .refine((g) => g.tipo !== "cambio" || g.antes.anio < g.ahora.anio, "antes tiene que ser anterior a ahora")
  .refine((g) => g.tipo !== "proporcion" || g.cuenta <= g.de, "cuenta no puede superar a de")
  // Un solo objeto partido en grupos: tienen que ser partes de un total y no más que las tramas que hay.
  .refine(
    (g) =>
      g.tipo !== "barras" ||
      !DE_CIEN.includes(g.dibujo ?? "") ||
      (g.items.length <= 4 && piezas(g.items.map((i) => i.valor)).length === 100),
    "este dibujo pide hasta cuatro partes que sumen 100",
  )

export type Grafico = z.infer<typeof graficoSchema>
export type DatoIndustria = { texto: string; fuente: string; url: string; anio: number; region: string; grafico?: Grafico }

/** El número como se escribe en cada idioma: 55,9% o 55.9%. */
export function porcentaje(valor: number, idioma: Locale): string {
  return `${idioma === "es" ? String(valor).replace(".", ",") : valor}%`
}

/**
 * Los cien puntos de un "antes y ahora": llenos hasta el valor menor y anillos hasta el mayor, así una baja no se lee
 * como si lo lleno fuera lo actual. Redondea al entero más cercano; el número escrito conserva el decimal.
 */
export function puntosDeCambio(antes: number, ahora: number): ("lleno" | "anillo" | "vacio")[] {
  const [llenos, marcados] = [Math.round(antes), Math.round(ahora)].sort((a, b) => a - b)
  return Array.from({ length: 100 }, (_, i) => (i < llenos ? "lleno" : i < marcados ? "anillo" : "vacio"))
}

/**
 * Si cada cifra del gráfico está también en el texto, como porcentaje entero y en el formato del idioma: ni 36% ni 6,8%
 * valen por 6. En "proporcion" el texto puede decir el porcentaje exacto en lugar de la proporción, así que no se mira.
 */
export function numerosEnTexto(g: Grafico, texto: string, idioma: Locale): boolean {
  if (g.tipo === "proporcion") return true
  const valores = g.tipo === "barras" ? g.items.map((i) => i.valor) : [g.antes.valor, g.ahora.valor]
  return valores.every((v) => new RegExp(`(?<!\\d[.,]?)${porcentaje(v, idioma).replace(".", "\\.")}`).test(texto))
}

type DatoConGrafico = DatoIndustria & { grafico: Grafico }

/** Parte los datos en los que se dibujan y los que quedan como texto, sin cambiar su orden. */
export function separarDatos(datos: DatoIndustria[]): { conGrafico: DatoConGrafico[]; sinGrafico: DatoIndustria[] } {
  return {
    conGrafico: datos.filter((d): d is DatoConGrafico => d.grafico !== undefined),
    sinGrafico: datos.filter((d) => d.grafico === undefined),
  }
}
