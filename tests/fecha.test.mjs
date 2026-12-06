import { test } from "node:test"
import assert from "node:assert/strict"
import { fechaIso } from "../lib/fecha.ts"

test("fechaIso: fecha válida da Date a medianoche UTC", () => {
  assert.equal(fechaIso("2026-03-01")?.toISOString(), "2026-03-01T00:00:00.000Z")
})

test("fechaIso: fecha inválida da undefined en vez de Invalid Date", () => {
  assert.equal(fechaIso("2026-13-01"), undefined)
  assert.equal(fechaIso("no-es-fecha"), undefined)
  assert.equal(fechaIso(""), undefined)
})
