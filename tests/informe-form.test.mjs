import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { informeFormSchema, informe, RUBROS } from "../content/informe/index.ts"

const valido = {
  nombre: "Ana Pérez",
  email: "ana@acme.com.ar",
  empresa: "Acme",
  web: "https://acme.com.ar",
  rubro: "seguros",
  tamano: "50 a 200",
  nota: "",
}

const mensajes = (locale, values) => {
  const r = informeFormSchema(locale).safeParse(values)
  return r.success ? [] : r.error.issues.map((i) => i.message)
}

test("informeFormSchema acepta un pedido válido con la nota vacía", () => {
  assert.deepEqual(mensajes("es", valido), [])
  assert.deepEqual(mensajes("es", { ...valido, nota: undefined }), [])
})

test("informeFormSchema toma una web sin esquema como https y rechaza otros esquemas", () => {
  for (const locale of ["es", "en"]) {
    assert.deepEqual(mensajes(locale, { ...valido, web: "ftp://acme.com.ar" }), [informe[locale].formErrors.webHttp])
  }
  for (const web of ["acme.com.ar", "www.acme.com", "acme.com/contacto"]) {
    const r = informeFormSchema("es").safeParse({ ...valido, web })
    assert.equal(r.success, true, web)
    assert.equal(r.data.web, `https://${web}`)
  }
  assert.equal(informeFormSchema("es").safeParse({ ...valido, web: "http://acme.com.ar" }).data?.web, "http://acme.com.ar")
  assert.equal(informeFormSchema("es").safeParse({ ...valido, web: "https://acme.com.ar" }).data?.web, "https://acme.com.ar")
})

test("informeFormSchema rechaza una web que no es un dominio", () => {
  const m = informe.es.formErrors
  for (const web of ["acme", "acme .com", "https://localhost", "acme.c"]) {
    assert.deepEqual(mensajes("es", { ...valido, web }), [m.webInvalida], web)
  }
})

test("informeFormSchema replica las reglas de la plataforma, cada una con su mensaje", () => {
  const m = informe.es.formErrors
  assert.deepEqual(mensajes("es", { ...valido, nombre: "a".repeat(81) }), [m.nombreLargo])
  assert.deepEqual(mensajes("es", { ...valido, nombre: "a".repeat(80) }), [])
  for (const malo of ["ver https://x.io", "www.acme.com", "ana@acme", "<b>Ana</b>"]) {
    assert.deepEqual(mensajes("es", { ...valido, nombre: malo }), [m.nombreSinLinks], malo)
    assert.deepEqual(mensajes("es", { ...valido, empresa: malo }), [m.empresaSinLinks], malo)
  }
  assert.deepEqual(mensajes("es", { ...valido, empresa: "a".repeat(121) }), [m.empresaLarga])
  assert.deepEqual(mensajes("es", { ...valido, email: "ana@acme.com, bo@acme.com" }), [m.emailUnico])
  assert.deepEqual(mensajes("es", { ...valido, email: "ana@acme.com;bo@acme.com" }), [m.emailUnico])
  assert.deepEqual(mensajes("es", { ...valido, email: "ana" }), [m.emailInvalido])
  assert.deepEqual(mensajes("es", { ...valido, email: `${"a".repeat(250)}@acme.com` }), [m.emailLargo])
  assert.deepEqual(mensajes("es", { ...valido, web: `https://acme.com/${"a".repeat(300)}` }), [m.webLarga])
  assert.deepEqual(mensajes("es", { ...valido, nota: "a".repeat(501) }), [m.notaLarga])
  assert.deepEqual(mensajes("es", { ...valido, rubro: "transversal" }), [m.opcionRequerida])
  assert.deepEqual(mensajes("es", { ...valido, nombre: "" }), [m.nombreRequerido])
  assert.deepEqual(mensajes("es", { ...valido, web: "" }), [m.webRequerida])
})

test("los rubros son los 6 verticales y otro, con nombre en es y en", () => {
  assert.deepEqual(RUBROS, [
    "agroindustria-granos",
    "industria-manufacturera",
    "servicios-profesionales",
    "seguros",
    "distribucion-mayorista",
    "retail-alimenticio",
    "otro",
  ])
  for (const locale of ["es", "en"]) {
    assert.deepEqual(Object.keys(informe[locale].rubros), [...RUBROS])
    for (const nombre of Object.values(informe[locale].rubros)) assert.ok(nombre.length > 0)
  }
})

test("el mensaje de éxito nombra el email y en español usa tuteo", () => {
  assert.equal(informe.es.exito("ana@acme.com"), "Te mandamos un mail a ana@acme.com. Abre el link para generar tu informe.")
  assert.match(informe.en.exito("ana@acme.com"), /ana@acme\.com/)
})

test("el campo email explica antes de enviar que tiene que ser de la empresa, del dominio de la web", () => {
  assert.match(informe.es.fields.emailAyuda, /empresa/)
  assert.match(informe.es.fields.emailAyuda, /dominio/)
  assert.match(informe.es.fields.emailAyuda, /personales/)
  assert.match(informe.en.fields.emailAyuda, /company/)
  assert.match(informe.en.fields.emailAyuda, /domain/)
  assert.match(informe.en.fields.emailAyuda, /[Pp]ersonal/)
})

test("el formulario declara una action sin parámetros: GA4 la manda sola como form_destination", () => {
  const tsx = readFileSync(new URL("../components/informe-form.tsx", import.meta.url), "utf8")
  assert.match(tsx, /<form action=\{pathFor\("\/informe", locale\)\} onSubmit=\{handleSubmit\(onSubmit\)\}/)
})
