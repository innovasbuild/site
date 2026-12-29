import { test } from "node:test"
import assert from "node:assert/strict"
import nextConfig from "../next.config.mjs"
import { REGLAS_SEGUIMIENTO } from "../lib/informe-flujo.ts"

const conCsp = (await nextConfig.headers()).filter((r) => r.headers.some((h) => h.key === "Content-Security-Policy"))
const csp = Object.fromEntries(
  (conCsp[0]?.headers.find((h) => h.key === "Content-Security-Policy").value ?? "")
    .split("; ")
    .map((d) => d.split(" "))
    .map(([directiva, ...fuentes]) => [directiva, fuentes]),
)

test("la CSP va en las mismas rutas con empresa que conoce el seguimiento, y en ninguna otra", () => {
  assert.deepEqual(
    conCsp.map((r) => r.source).sort(),
    REGLAS_SEGUIMIENTO.conSlug.map((r) => `${r.prefijo}:slug+`).sort(),
  )
})

test("la CSP deja salir los eventos de GA4 y de HubSpot, y nada hacia googletagmanager.com, sin tocar los scripts", () => {
  assert.deepEqual(Object.keys(csp).sort(), ["connect-src", "frame-src", "img-src"])
  for (const directiva of ["connect-src", "img-src"]) {
    for (const host of ["'self'", "https://*.google-analytics.com", "https://analytics.google.com", "https://*.analytics.google.com"]) {
      assert.ok(csp[directiva].includes(host), `${directiva} ${host}`)
    }
  }
  for (const directiva of ["connect-src", "img-src"]) assert.ok(csp[directiva].includes("https://track.hubspot.com"), directiva)
  // El respaldo de GA4, solo esa ruta: otros pedidos a www.google.com llevan la dirección completa.
  assert.ok(csp["connect-src"].includes("https://www.google.com/g/collect"))
  assert.doesNotMatch(Object.values(csp).flat().join(" "), /googletagmanager|\*(?!\.)|https:(?!\/\/)/)
})
