import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

interface FaqItem {
  question: string
  answer: string
}

interface FaqProps {
  items: FaqItem[]
}

export function Faq({ items }: FaqProps) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((item, index) => (
        <AccordionItem key={item.question} value={`item-${index}`} className="group border-ink/20">
          <AccordionTrigger className="text-left font-display text-lg text-ink hover:no-underline">
            {item.question}
          </AccordionTrigger>
          {/* forceMount: las respuestas cerradas quedan en el HTML, ocultas con CSS, y coinciden con el FAQPage */}
          <AccordionContent forceMount className="text-sm leading-relaxed text-ink-70 group-data-[state=closed]:hidden">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
