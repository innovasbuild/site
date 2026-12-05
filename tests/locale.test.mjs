import { test } from "node:test"
import assert from "node:assert/strict"
import { registerHooks } from "node:module"

// next/navigation no tiene "exports": en ESM de node hay que pedir el archivo con extensión.
registerHooks({
  resolve(specifier, context, nextResolve) {
    return nextResolve(specifier === "next/navigation" ? "next/navigation.js" : specifier, context)
  },
})
const { localeOrNotFound } = await import("../lib/locale.ts")

test("localeOrNotFound acepta es y en", () => {
  assert.equal(localeOrNotFound("es"), "es")
  assert.equal(localeOrNotFound("en"), "en")
})

test("localeOrNotFound responde 404 para cualquier otro valor", () => {
  for (const lang of ["fr", "fr.json", "", "ES", "en.json"]) {
    assert.throws(() => localeOrNotFound(lang), (e) => String(e?.digest).includes("404"), JSON.stringify(lang))
  }
})
