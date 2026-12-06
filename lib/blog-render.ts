// Lógica pura del render del blog. Sin alias "@/" ni next/*, para que node --test la cargue directo.

/** Link que sale del sitio: absoluto con protocolo, o protocol-relative. */
export function esLinkExterno(href: string | undefined): boolean {
  return !!href && /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href) && !/^(?:mailto|tel):/i.test(href)
}

/** "2026-12-06" → fecha larga en el idioma, sin corrimiento por zona horaria. */
export function formatearFecha(fecha: string, locale: "es" | "en"): string {
  const d = new Date(`${fecha}T00:00:00Z`)
  if (Number.isNaN(d.getTime())) return fecha
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(d)
}
