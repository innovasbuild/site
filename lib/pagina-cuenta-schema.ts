// Contrato de una página de cuenta, en zod 3. Réplica del contrato de la plataforma
// (agents-paginas/lib/account-pages/contract.ts); mismas reglas, mismos nombres.
// El tipo inferido tiene que seguir siendo asignable a PresentacionCuenta
// (lo comprueba tests/fixtures/pagina-cuenta-tipo.ts dentro de `tsc`).
import { z } from "zod"

export const CONTRACT_VERSION = 1

const text = z.string()
const hexColor = z.string().regex(/^#[0-9a-fA-F]{6}$/, "color #RRGGBB")

// `https://…`, `mailto:…` o una ruta `/x`. Sin espacios, controles ni barras
// invertidas: el navegador los normaliza y `/\x` o `/<tab>/x` terminan siendo `//x`.
const hasForbiddenChar = (v: string) => [...v].some((c) => c <= " " || c === "\x7f" || c === "\\")

const href = z
  .string()
  .refine(
    (v) =>
      !hasForbiddenChar(v) &&
      (v.startsWith("https://") || v.startsWith("mailto:") || v === "/" || /^\/[^/]/.test(v)),
    "href inválido: solo https://, mailto: o una ruta que empieza con / (sin //, espacios ni \\)",
  )

const index = z.number().int().min(0)

const lobulo = z.strictObject({
  nombre: text,
  color: hexColor,
  texto: text,
  nodos: z.array(z.union([text, z.strictObject({ nombre: text, fase: index })])),
})

const parteDemo = z.union([
  z.strictObject({ texto: text }),
  z.strictObject({
    barras: z.array(z.strictObject({ etiqueta: text, valor: z.number(), lobulo: index.optional() })),
  }),
  z.strictObject({ filas: z.array(z.tuple([text, text])) }),
  z.strictObject({ archivo: text }),
  z.strictObject({
    acciones: z.strictObject({ si: text, no: text, hecho: text, descartado: text }),
  }),
  z.strictObject({ fuente: text }),
])

const skill = z.strictObject({
  pestana: text,
  nombre: text,
  disparador: text,
  pasos: z.array(text),
  resultado: z.array(parteDemo),
  antes: text,
  ahora: text,
})

const tareaRepetitiva = z.strictObject({
  tarea: text,
  volumen: text,
  horas: text,
  tipo: z.enum(["regla", "skill", "persona"]),
})

const titulado = z.strictObject({ titulo: text, texto: text })

export const paginaCuentaSchema = z.strictObject({
  slug: z
    .string()
    .max(80)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "slug inválido"),
  idioma: z.enum(["es", "en"]),
  meta: z.strictObject({ titulo: text, descripcion: text }),
  sistema: text,
  cuenta: text,
  portada: z.strictObject({ eyebrow: text, titulo: text, bajada: text, pista: text }),
  hoy: z.strictObject({ titulo: text, giro: text, dolores: z.array(text) }),
  idea: z.strictObject({
    eyebrow: text,
    titulo: text,
    bajada: text,
    rotuloLobulo: text,
    lobulos: z.array(lobulo).min(1),
    cierreTitulo: text,
    cierreBajada: text,
  }),
  comoFunciona: z
    .strictObject({
      eyebrow: text,
      titulo: text,
      pasos: z.array(
        z.strictObject({ rotulo: text, titulo: text, texto: text, central: z.boolean().optional() }),
      ),
      nota: text.optional(),
    })
    .optional(),
  repetitivo: z.strictObject({
    eyebrow: text,
    titulo: text,
    bajada: text.optional(),
    rotulo: text,
    columnas: z.tuple([text, text, text, text]),
    tipos: z.strictObject({ regla: text, skill: text, persona: text }),
    filas: z.array(tareaRepetitiva).min(1),
    total: text.optional(),
  }),
  beneficios: z
    .strictObject({
      eyebrow: text,
      titulo: text,
      cifras: z
        .array(
          z.strictObject({
            valor: z.number(),
            prefijo: text.optional(),
            sufijo: text.optional(),
            texto: text,
          }),
        )
        .optional(),
      items: z.array(titulado),
      fuente: text.optional(),
    })
    .optional(),
  consola: z.strictObject({
    eyebrow: text,
    titulo: text,
    rotulo: text,
    nota: text,
    rotulos: z.strictObject({ enMarcha: text, listo: text, antes: text, ahora: text }),
    skills: z.array(skill).min(1),
  }),
  procesos: z.strictObject({
    eyebrow: text,
    titulo: text,
    bajada: text.optional(),
    rotuloHoy: text,
    rotuloCon: text,
    items: z.array(z.strictObject({ titulo: text, hoy: text, con: text })),
  }),
  etapas: z.strictObject({
    eyebrow: text,
    titulo: text,
    rotuloResultado: text,
    fases: z.array(z.strictObject({ rotulo: text, titulo: text, texto: text, resultado: text })).min(1),
    nota: text.optional(),
  }),
  control: z.strictObject({ eyebrow: text, titulo: text, items: z.array(titulado) }),
  cierre: z.strictObject({
    frase: text,
    bajada: text.optional(),
    cta: z.strictObject({ texto: text, href }).optional(),
  }),
})

export type PaginaCuenta = z.infer<typeof paginaCuentaSchema>
