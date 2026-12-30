import Link from "next/link"
import { Arrow } from "@/components/arrow"
import type { Cta } from "@/content/types"

/** Cierre de la página: título, texto, el CTA al diagnóstico, el secundario a la reunión y, si hay hub del blog, su link. */
export function Cierre({ titulo, texto, cta, secundario, blog }: { titulo: string; texto: string; cta: Cta; secundario: Cta; blog?: Cta }) {
  return (
    <section className="border-t border-line bg-paper-soft">
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">{titulo}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-balance text-[17px] leading-[1.6] text-ink-70">{texto}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={cta.href}
            className="inline-block rounded-full bg-teal px-7 py-3 text-base font-bold text-on-brand transition-transform hover:-translate-y-0.5 hover:shadow-teal"
          >
            {cta.label}
          </Link>
          <Link
            href={secundario.href}
            className="inline-block rounded-full border border-ink px-7 py-3 text-base font-bold text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            {secundario.label}
          </Link>
        </div>
        {blog && (
          <p className="mt-8 font-mono text-xs uppercase tracking-wider">
            <Link href={blog.href} className="text-teal underline-offset-4 hover:underline">
              {blog.label} <Arrow />
            </Link>
          </p>
        )}
      </div>
    </section>
  )
}
