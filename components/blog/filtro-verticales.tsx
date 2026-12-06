import Link from "next/link"
import { cn } from "@/lib/utils"
import { VERTICALS, type Vertical } from "@/lib/blog-schema"
import { pathFor, type Locale } from "@/lib/i18n"
import { blog } from "@/content/blog"

/** Filtro por vertical: links a los hubs (sin JS de cliente). `activo` undefined = índice completo. */
export function FiltroVerticales({ locale, activo }: { locale: Locale; activo?: Vertical }) {
  const { indice, verticales } = blog[locale]
  const chip = (on: boolean) =>
    cn(
      "inline-block rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors",
      on ? "border-ink bg-ink text-paper" : "border-ink text-ink hover:bg-ink hover:text-paper",
    )
  return (
    <nav aria-label={indice.titulo} className="flex flex-wrap gap-2">
      <Link href={pathFor("/blog", locale)} className={chip(!activo)} aria-current={!activo ? "page" : undefined}>
        {indice.todos}
      </Link>
      {VERTICALS.map((v) => (
        <Link key={v} href={pathFor(`/blog/${v}`, locale)} className={chip(v === activo)} aria-current={v === activo ? "page" : undefined}>
          {verticales[v].rotulo}
        </Link>
      ))}
    </nav>
  )
}
