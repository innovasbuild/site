import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { lang } from "next/root-params"
import { Hero } from "@/components/hero"
import { JsonLd } from "@/components/json-ld"
import { Datos } from "@/components/industria/datos"
import { Dolores } from "@/components/industria/dolores"
import { Procesos } from "@/components/industria/procesos"
import { ConsolaIndustria } from "@/components/industria/consola-industria"
import { Decisiones } from "@/components/industria/decisiones"
import { Implementacion } from "@/components/industria/implementacion"
import { InvitacionQuiz } from "@/components/industria/invitacion-quiz"
import { Preguntas } from "@/components/industria/preguntas"
import { Cierre } from "@/components/industria/cierre"
import { industriaPorClave, industrias } from "@/content/industrias"
import { fichaDe } from "@/content/quiz"
import { buildBlogMetadata } from "@/lib/blog-metadata"
import { RUBRO_DE_INDUSTRIA, enlaceQuiz } from "@/lib/enlace-quiz"
import { INDUSTRIAS, pathFor } from "@/lib/i18n"
import { breadcrumbSchema } from "@/lib/json-ld"
import { localeOrNotFound } from "@/lib/locale"
import { faqSchema } from "@/lib/schema"

const BASE = "https://innov.as"

/**
 * Una página por industria: /industrias/<es> y /en/industries/<en>; el proxy reescribe las dos a
 * /<lang>/industrias/<es>. Se prerenderizan las de INDUSTRIAS para los dos idiomas (el `lang` lo pone el layout).
 * Sin dynamicParams = false, por lo que explica el layout: un slug fuera de la lista llega acá y responde 404.
 */
export function generateStaticParams() {
  return INDUSTRIAS.map((i) => ({ industria: i.es }))
}

type Props = { params: Promise<{ industria: string }> }

async function resolver(params: Props["params"]) {
  const locale = localeOrNotFound(await lang())
  const { industria } = await params
  const p = industriaPorClave(locale, industria)
  if (!p) notFound()
  return { locale, p }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, p } = await resolver(params)
  return buildBlogMetadata({ key: `/industrias/${p.clave}`, locale, title: p.meta.titulo, description: p.meta.descripcion })
}

export default async function IndustriaPage({ params }: Props) {
  const { locale, p } = await resolver(params)
  const { ui } = industrias[locale]
  // El FAQPage sale del mismo arreglo que se muestra: Google exige que el texto del schema sea visible.
  const preguntas = p.faq.items.map((i) => ({ question: i.pregunta, answer: i.respuesta }))
  const url = (key: string) => `${BASE}${pathFor(key, locale)}`
  const migas = breadcrumbSchema([
    { name: ui.breadcrumbInicio, url: url("/") },
    { name: ui.indice.titulo, url: url("/industrias") },
    { name: p.nombre, url: url(`/industrias/${p.clave}`) },
  ])
  const rubro = RUBRO_DE_INDUSTRIA[p.clave]
  const diagnostico = { label: ui.ctaDiagnostico, href: enlaceQuiz(locale, { origen: "industria", rubro }) }
  const reunion = { label: ui.ctaReunion, href: pathFor("/contacto", locale) }
  // La sección de datos es opcional: los números de las secciones se cuentan sobre las que se muestran.
  let seccion = 0
  const indice = () => String(++seccion).padStart(2, "0")

  return (
    <main>
      <JsonLd data={faqSchema(preguntas)} />
      <JsonLd data={migas} />
      <Hero field="blocks" eyebrow={ui.indice.eyebrow} posterTitle={p.h1} posterSize="sm" subhead={p.respuesta} ctaPrimary={diagnostico} />
      {p.datos && <Datos p={p} datos={p.datos} ui={ui} idioma={locale} index={indice()} />}
      <InvitacionQuiz textos={ui.invitacion} oportunidades={fichaDe(rubro, locale).oportunidades.map((o) => o.tarea)} cta={diagnostico} />
      <Dolores p={p} index={indice()} />
      <Procesos p={p} index={indice()} />
      <ConsolaIndustria sistema={locale === "en" ? "AI Central" : "Central IA"} consola={p.consola} />
      <Decisiones p={p} index={indice()} />
      <Implementacion p={p} index={indice()} />
      <Preguntas titulo={p.faq.titulo} label={p.nombre} index={indice()} items={preguntas} />
      <Cierre
        titulo={p.cierre.titulo}
        texto={p.cierre.texto}
        cta={diagnostico}
        secundario={reunion}
        blog={p.blog ? { label: ui.verArticulos, href: pathFor(`/blog/${p.blog}`, locale) } : undefined}
      />
    </main>
  )
}
