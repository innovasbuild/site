import { test } from "node:test"
import assert from "node:assert/strict"
import { esLinkExterno, formatearFecha } from "../lib/blog-render.ts"

test("esLinkExterno distingue externos de internos", () => {
  assert.equal(esLinkExterno("https://example.com/a"), true)
  assert.equal(esLinkExterno("//example.com/a"), true)
  assert.equal(esLinkExterno("/contacto"), false)
  assert.equal(esLinkExterno("#seccion"), false)
  assert.equal(esLinkExterno("mailto:a@b.com"), false)
  assert.equal(esLinkExterno(undefined), false)
})

test("formatearFecha no se corre por zona horaria", () => {
  assert.match(formatearFecha("2026-12-01", "es"), /^1 de diciembre de 2026$/)
  assert.equal(formatearFecha("2026-12-01", "en"), "December 1, 2026")
  assert.equal(formatearFecha("basura", "es"), "basura")
})
