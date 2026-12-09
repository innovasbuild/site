import { PosterHeading } from "@/components/poster-heading"
import { SectionKicker } from "@/components/section-kicker"

/**
 * Preguntas frecuentes del rubro. Recibe el mismo arreglo con el que la página arma el FAQPage. Las respuestas van
 * abiertas y no en el acordeón de components/faq: Radix no renderiza en el servidor el contenido cerrado, y acá cada
 * respuesta tiene que estar en el HTML para que la lean los buscadores y las IA.
 */
export function Preguntas({ titulo, label, index, items }: { titulo: string; label: string; index: string; items: { question: string; answer: string }[] }) {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <SectionKicker index={index} label={label} />
        <div className="mt-3">
          <PosterHeading size="sm">{titulo}</PosterHeading>
        </div>
        <div className="mt-8 divide-y divide-ink/20 border-y border-ink/20">
          {items.map((item) => (
            <div key={item.question} className="py-5">
              <h3 className="font-display text-lg text-ink">{item.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-70">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
