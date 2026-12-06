/** Date a medianoche UTC desde "YYYY-MM-DD", o undefined si no es una fecha válida (Next rompe el sitemap con Invalid Date). */
export function fechaIso(fecha: string): Date | undefined {
  const d = new Date(`${fecha}T00:00:00Z`)
  return Number.isNaN(d.getTime()) ? undefined : d
}
