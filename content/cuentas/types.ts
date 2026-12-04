/**
 * Contrato de una presentación por cuenta: la historia del cerebro contada para una empresa puntual.
 * El motor (components/cerebro-historia) es el mismo para todas; lo que cambia de una cuenta a otra es este objeto.
 *
 * Reglas de contenido:
 * - Los datos de la consola son inventados y se rotulan como ejemplo (`consola.rotulo`).
 * - Toda cifra de `beneficios.cifras` sale de una fuente que se nombra en `beneficios.fuente`.
 * - Un texto puede marcar una palabra destacada con *asteriscos*: se pinta con el color de acento.
 */

/** Un lóbulo del cerebro: un segmento, un área o un frente de la cuenta. Entre 2 y 6 por presentación. */
export interface Lobulo {
  nombre: string
  /** Color del lóbulo sobre fondo oscuro, en hex (#RRGGBB). */
  color: string
  /** Una o dos frases: qué gana este frente con el cerebro. */
  texto: string
  /**
   * Nodos con nombre: empresas, equipos o actividades. Entre 2 y 6 por lóbulo.
   * `fase` es el índice de la fase (de `etapas.fases`) en la que el nodo se enciende; si falta, el motor reparte.
   */
  nodos: (string | { nombre: string; fase: number })[]
}

/** Una pieza de lo que deja una skill en la consola. */
export type ParteDemo =
  | { texto: string }
  /** Barras de avance: `valor` en %, `lobulo` toma el color del lóbulo con ese índice. */
  | { barras: { etiqueta: string; valor: number; lobulo?: number }[] }
  | { filas: [string, string][] }
  | { archivo: string }
  /** Botones de confirmación: lo que pasa al aceptar y al rechazar. */
  | { acciones: { si: string; no: string; hecho: string; descartado: string } }
  | { fuente: string }

/**
 * Una skill en marcha: un trabajo que se repite y que Central IA hace sola, con el criterio escrito del equipo, y deja
 * listo para que una persona lo apruebe. No arranca con una pregunta: arranca con su disparador (una hora, un evento).
 */
export interface Skill {
  /** Nombre corto para la pestaña. */
  pestana: string
  /** Nombre completo de la skill ("Reposición semanal"). */
  nombre: string
  /** Qué la dispara: una agenda o un evento ("Corre los lunes a las 7:00", "Cuando entra un pedido"). */
  disparador: string
  /** Lo que hace, en 3 a 5 pasos cortos que se completan uno por uno. */
  pasos: string[]
  /** Lo que deja listo: filas, barras, un archivo, la confirmación de una persona y la fuente. */
  resultado: ParteDemo[]
  /** Cuánto llevaba antes y cuánto lleva ahora ("6 horas por semana", "20 minutos de revisión"). */
  antes: string
  ahora: string
}

/** Una tarea que se repite, medida, y quién la toma con Central IA. */
export interface TareaRepetitiva {
  tarea: string
  /** Cuántas veces por mes ("1.200 por mes"). */
  volumen: string
  /** Horas que consume por mes ("160 horas"). */
  horas: string
  /** Quién la toma: una regla escrita, una skill con aprobación humana, o una persona porque pide criterio. */
  tipo: "regla" | "skill" | "persona"
}

export interface PresentacionCuenta {
  slug: string
  /** Idioma del texto. Las presentaciones son de un solo idioma: el de la cuenta. */
  idioma: "es" | "en"
  meta: { titulo: string; descripcion: string }
  /** Nombre del cerebro tal como lo ve la cuenta ("Central IA", "GAIA"). Va en el centro del dibujo y en la consola. */
  sistema: string
  /** Nombre de la cuenta, para la barra superior. */
  cuenta: string

  portada: { eyebrow: string; titulo: string; bajada: string; pista: string }

  /** El cerebro roto en islas. Los dolores se encienden de a uno al bajar; al final aparece el giro. */
  hoy: { titulo: string; giro: string; dolores: string[] }

  /** El cerebro rearmado: una vista general, un acercamiento por lóbulo y un cierre. */
  idea: {
    eyebrow: string
    titulo: string
    bajada: string
    /** Rótulo sobre el nombre de cada lóbulo ("Segmento", "Área"). */
    rotuloLobulo: string
    lobulos: Lobulo[]
    cierreTitulo: string
    cierreBajada: string
  }

  /** Bloque opcional entre la idea y lo repetitivo. */
  comoFunciona?: { eyebrow: string; titulo: string; pasos: { rotulo: string; titulo: string; texto: string; central?: boolean }[]; nota?: string }
  /**
   * El trabajo que se repite, medido: volumen, horas y quién lo toma. Datos inventados y rotulados como ejemplo,
   * salvo que salgan de un relevamiento con fuente.
   */
  repetitivo: {
    eyebrow: string
    titulo: string
    bajada?: string
    /** Rótulo visible de que los datos son de ejemplo. */
    rotulo: string
    /** Encabezados de las columnas: tarea, volumen, horas y quién la toma. */
    columnas: [string, string, string, string]
    /** Texto de cada tipo ("Una regla", "Una skill", "Una persona"). */
    tipos: Record<TareaRepetitiva["tipo"], string>
    filas: TareaRepetitiva[]
    /** Una frase de cierre debajo de la tabla, por ejemplo el total de horas que quedan disponibles. */
    total?: string
  }

  /** Bloque opcional después de las decisiones: lo que gana la cuenta. */
  beneficios?: {
    eyebrow: string
    titulo: string
    cifras?: { valor: number; prefijo?: string; sufijo?: string; texto: string }[]
    items: { titulo: string; texto: string }[]
    fuente?: string
  }

  /** Skills en marcha: el trabajo repetitivo hecho solo, de punta a punta, con una persona que aprueba. */
  consola: {
    eyebrow: string
    titulo: string
    /** Rótulo visible de que los datos son inventados. */
    rotulo: string
    /** Debajo de la consola: el chat como una puerta más ("y si alguien necesita algo puntual, le pregunta"). */
    nota: string
    /** Rótulos de la consola en el idioma de la cuenta. */
    rotulos: { enMarcha: string; listo: string; antes: string; ahora: string }
    skills: Skill[]
  }

  /**
   * Decisiones que hoy viven en la cabeza de alguien y que se automatizan porque el criterio queda escrito y aprobado.
   * `hoy`: dónde vive la decisión. `con`: el criterio escrito y lo que se resuelve solo a partir de él.
   */
  procesos: {
    eyebrow: string
    titulo: string
    /** Una o dos frases: cómo el criterio pasa de una persona al método. */
    bajada?: string
    rotuloHoy: string
    rotuloCon: string
    items: { titulo: string; hoy: string; con: string }[]
  }

  /** Cada fase enciende una parte del cerebro. La primera arranca con todo apagado. */
  etapas: {
    eyebrow: string
    titulo: string
    rotuloResultado: string
    fases: { rotulo: string; titulo: string; texto: string; resultado: string }[]
    nota?: string
  }

  control: { eyebrow: string; titulo: string; items: { titulo: string; texto: string }[] }

  /** `bajada`: una o dos frases debajo de la frase de cierre, antes del botón. */
  cierre: { frase: string; bajada?: string; cta?: { texto: string; href: string } }
}
