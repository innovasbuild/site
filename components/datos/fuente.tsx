import type { DatoIndustria } from "@/lib/grafico"

interface Props {
  dato: DatoIndustria
  /** El rótulo que antecede a la fuente ("Fuente", "Source"). */
  fuente: string
  /** Aviso para lectores de pantalla en el link. */
  nuevaPestana: string
}

/** De dónde sale un dato: la fuente con su link, el año y la región. Va dentro del párrafo de quien la muestra. */
export function Fuente({ dato, fuente, nuevaPestana }: Props) {
  return (
    <>
      {fuente}:{" "}
      <a
        href={dato.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-teal underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
      >
        {dato.fuente}
        <span className="sr-only"> ({nuevaPestana})</span>
      </a>
      {` · ${dato.anio} · ${dato.region}`}
    </>
  )
}
