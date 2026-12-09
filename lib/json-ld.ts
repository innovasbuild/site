/** Serializa JSON-LD para un <script>: escapa `<` para que un texto remoto no pueda cerrar la etiqueta. */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

/** BreadcrumbList para schema.org: posiciones desde 1, en el orden recibido. Las URLs llegan absolutas y van tal cual. */
export function breadcrumbSchema(items: { name: string; url: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: item.url })),
  }
}
