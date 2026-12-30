import { test } from "node:test"
import assert from "node:assert/strict"
import { contactoFormSchema } from "../content/informe/index.ts"
import { quiz } from "../content/quiz/index.ts"

const valido = { nombre: "Ana Pérez", email: "ana@acme.com.ar", empresa: "Acme", web: "https://acme.com.ar" }

const mensajes = (locale, values) => {
  const r = contactoFormSchema(locale).safeParse(values)
  return r.success ? [] : r.error.issues.map((i) => i.message)
}

test("contactoFormSchema acepta un contacto válido", () => {
  for (const locale of ["es", "en"]) assert.deepEqual(mensajes(locale, valido), [])
})

test("contactoFormSchema toma una web sin esquema como https y rechaza otros esquemas", () => {
  for (const locale of ["es", "en"]) {
    assert.deepEqual(mensajes(locale, { ...valido, web: "ftp://acme.com.ar" }), [quiz[locale].errores.webHttp])
  }
  for (const web of ["acme.com.ar", "www.acme.com", "acme.com/contacto"]) {
    const r = contactoFormSchema("es").safeParse({ ...valido, web })
    assert.equal(r.success, true, web)
    assert.equal(r.data.web, `https://${web}`)
  }
  for (const web of ["http://acme.com.ar", "https://acme.com.ar"]) {
    assert.equal(contactoFormSchema("es").safeParse({ ...valido, web }).data?.web, web)
  }
})

test("la web se mide como viaja, con https://: hasta 300", () => {
  const web = (largo) => `acme.com/${"a".repeat(largo - "acme.com/".length)}`
  for (const locale of ["es", "en"]) {
    const { webLarga } = quiz[locale].errores
    const validar = (valor) => contactoFormSchema(locale).safeParse({ ...valido, web: valor })
    assert.equal(validar(web(292)).data?.web.length, 300)
    assert.equal(validar(`https://${web(292)}`).data?.web.length, 300)
    assert.deepEqual(validar(web(293)).error?.issues.map((i) => i.message), [webLarga])
    assert.deepEqual(validar(`https://${web(293)}`).error?.issues.map((i) => i.message), [webLarga])
  }
})

test("contactoFormSchema rechaza una web que no es un dominio", () => {
  for (const web of ["acme", "acme .com", "https://localhost", "acme.c"]) {
    assert.deepEqual(mensajes("es", { ...valido, web }), [quiz.es.errores.webInvalida], web)
  }
})

test("contactoFormSchema replica las reglas de la plataforma, cada una con su mensaje", () => {
  for (const locale of ["es", "en"]) {
    const m = quiz[locale].errores
    const da = (cambio, mensaje) => assert.deepEqual(mensajes(locale, { ...valido, ...cambio }), mensaje ? [mensaje] : [], JSON.stringify(cambio))
    da({ nombre: "a".repeat(81) }, m.nombreLargo)
    da({ nombre: "a".repeat(80) })
    for (const malo of ["ver https://x.io", "www.acme.com", "ana@acme", "<b>Ana</b>"]) {
      da({ nombre: malo }, m.nombreSinLinks)
      da({ empresa: malo }, m.empresaSinLinks)
    }
    da({ empresa: "a".repeat(121) }, m.empresaLarga)
    da({ email: "ana@acme.com, bo@acme.com" }, m.emailUnico)
    da({ email: "ana@acme.com;bo@acme.com" }, m.emailUnico)
    da({ email: "ana" }, m.emailInvalido)
    da({ email: `${"a".repeat(250)}@acme.com` }, m.emailLargo)
    da({ nombre: "" }, m.nombreRequerido)
    da({ empresa: "" }, m.empresaRequerida)
    da({ web: "" }, m.webRequerida)
  }
})

test("el mensaje de éxito nombra el email y en español usa tuteo", () => {
  assert.equal(quiz.es.exito("ana@acme.com"), "Te mandamos un mail a ana@acme.com. Abre el link y armamos tu plan.")
  assert.match(quiz.en.exito("ana@acme.com"), /ana@acme\.com/)
})

test("el campo email explica antes de enviar que tiene que ser de la empresa, del dominio de la web", () => {
  for (const re of [/empresa/, /dominio/, /personales/]) assert.match(quiz.es.contacto.campos.emailAyuda, re)
  for (const re of [/company/, /domain/, /[Pp]ersonal/]) assert.match(quiz.en.contacto.campos.emailAyuda, re)
})
