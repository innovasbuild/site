import ReactMarkdown, { type Components } from "react-markdown"
import remarkGfm from "remark-gfm"
import { esLinkExterno } from "@/lib/blog-render"

// Sin rehype-raw: el HTML crudo del cuerpo queda escapado como texto. El h1 del artículo es el titular de la
// página, así que un "#" dentro del cuerpo baja a h2.
const components: Components = {
  h1: ({ node: _node, ...props }) => <h2 className="mt-12 font-display text-3xl font-bold text-ink" {...props} />,
  h2: ({ node: _node, ...props }) => <h2 className="mt-12 font-display text-3xl font-bold text-ink" {...props} />,
  h3: ({ node: _node, ...props }) => <h3 className="mt-8 font-display text-2xl font-bold text-ink" {...props} />,
  h4: ({ node: _node, ...props }) => <h4 className="mt-6 font-display text-xl font-bold text-ink" {...props} />,
  p: ({ node: _node, ...props }) => <p className="mt-5 text-[18px] leading-[1.7] text-ink-70" {...props} />,
  ul: ({ node: _node, ...props }) => <ul className="mt-5 list-disc space-y-2 pl-6 text-[18px] leading-[1.7] text-ink-70" {...props} />,
  ol: ({ node: _node, ...props }) => <ol className="mt-5 list-decimal space-y-2 pl-6 text-[18px] leading-[1.7] text-ink-70" {...props} />,
  blockquote: ({ node: _node, ...props }) => <blockquote className="mt-6 border-l-4 border-teal pl-5 font-display text-xl text-ink" {...props} />,
  hr: ({ node: _node, ...props }) => <hr className="my-10 border-line" {...props} />,
  strong: ({ node: _node, ...props }) => <strong className="font-bold text-ink" {...props} />,
  code: ({ node: _node, ...props }) => <code className="rounded bg-paper-soft px-1.5 py-0.5 font-mono text-[0.9em] text-ink" {...props} />,
  pre: ({ node: _node, ...props }) => <pre className="mt-6 overflow-x-auto rounded border border-line bg-paper-soft p-4 font-mono text-sm" {...props} />,
  table: ({ node: _node, ...props }) => (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-left text-base text-ink-70" {...props} />
    </div>
  ),
  th: ({ node: _node, ...props }) => <th className="border-b border-ink px-3 py-2 font-bold text-ink" {...props} />,
  td: ({ node: _node, ...props }) => <td className="border-b border-line px-3 py-2" {...props} />,
  img: ({ node: _node, alt, ...props }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt ?? ""} loading="lazy" decoding="async" className="mt-6 w-full rounded border border-line" {...props} />
  ),
  a: ({ node: _node, href, ...props }) => (
    <a
      href={href}
      className="font-bold text-teal underline-offset-2 hover:underline"
      {...(esLinkExterno(href) ? { target: "_blank", rel: "noopener" } : {})}
      {...props}
    />
  ),
}

export function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </ReactMarkdown>
  )
}
