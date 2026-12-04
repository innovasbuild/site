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

/** Una pieza de la respuesta del cerebro en la consola. */
export type ParteDemo =
  | { texto: string }
  /** Barras de avance: `valor` en %, `lobulo` toma el color del lóbulo con ese índice. */
  | { barras: { etiqueta: string; valor: number; lobulo?: number }[] }
  | { filas: [string, string][] }
  | { archivo: string }
  /** Botones de confirmación: lo que pasa al aceptar y al rechazar. */
  | { acciones: { si: string; no: string; hecho: string; descartado: string } }
  | { fuente: string }

export interface Demo {
  pestana: string
  pregunta: string
  respuesta: ParteDemo[]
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

  /** Bloques opcionales entre la idea y la consola. */
  comoFunciona?: { eyebrow: string; titulo: string; pasos: { rotulo: string; titulo: string; texto: string; central?: boolean }[]; nota?: string }
  beneficios?: {
    eyebrow: string
    titulo: string
    cifras?: { valor: number; prefijo?: string; sufijo?: string; texto: string }[]
    items: { titulo: string; texto: string }[]
    fuente?: string
  }

  consola: {
    eyebrow: string
    titulo: string
    /** Rótulo visible de que los datos son inventados. */
    rotulo: string
    nota: string
    demos: Demo[]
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
