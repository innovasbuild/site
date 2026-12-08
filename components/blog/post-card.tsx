import Link from "next/link"
import type { BlogIndexItem } from "@/lib/blog-schema"
import { formatearFecha } from "@/lib/blog-render"
import { pathFor, type Locale } from "@/lib/i18n"
import { blog } from "@/content/blog"

export function PostCard({ post, locale }: { post: BlogIndexItem; locale: Locale }) {
  const { titulo, descripcion } = post[locale]
  const alt = locale === "en" ? post.portada?.alt_en : post.portada?.alt_es
  return (
    <Link
      href={pathFor(`/blog/${post.vertical}/${post.slug}`, locale)}
      className="group flex flex-col overflow-hidden rounded border border-ink bg-paper-soft transition-transform hover:-translate-y-0.5"
    >
      {post.portada && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.portada.url} alt={alt ?? ""} loading="lazy" decoding="async" className="aspect-[16/9] w-full border-b border-ink object-cover" />
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-xs uppercase tracking-wider text-teal">
          {blog[locale].verticales[post.vertical].rotulo} <span className="text-ink-40">
            · <time dateTime={post.fecha}>{formatearFecha(post.fecha, locale)}</time>
          </span>
        </p>
        <h3 className="mt-3 font-display text-xl font-bold text-ink group-hover:underline">{titulo}</h3>
        <p className="mt-2 text-sm leading-[1.6] text-ink-70">{descripcion}</p>
      </div>
    </Link>
  )
}
