import { Arrow } from "@/components/arrow"
import { cn } from "@/lib/utils"

/** Lista con la flecha de la notación como viñeta. Sobre foto o tinta (`surface="dark"`) la flecha va en lima. */
export function ArrowList({
  items,
  className,
  surface = "light",
}: {
  items: readonly string[]
  className?: string
  surface?: "light" | "dark"
}) {
  const oscuro = surface === "dark"
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className={cn("flex gap-3 text-sm leading-relaxed", oscuro ? "text-paper/80" : "text-ink-70")}>
          <Arrow className={cn("mt-[0.45em]", oscuro ? "text-lima" : "text-teal")} /> <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
