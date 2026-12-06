/** Serializa JSON-LD para un <script>: escapa `<` para que un texto remoto no pueda cerrar la etiqueta. */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
