import { test } from "node:test"
import assert from "node:assert/strict"
import { breadcrumbSchema, serializeJsonLd } from "../lib/json-ld.ts"

test("serializeJsonLd: un título con </script> no cierra el script", () => {
  const out = serializeJsonLd({ headline: "</script><script>alert(1)</script>" })
  assert.ok(!out.includes("</script"))
  assert.ok(!out.includes("<"))
  assert.equal(JSON.parse(out).headline, "</script><script>alert(1)</script>")
})

test("breadcrumbSchema numera desde 1 y conserva las URLs", () => {
  const s = breadcrumbSchema([{ name: "Inicio", url: "https://innov.as/" }, { name: "Industrias", url: "https://innov.as/industrias" }])
  assert.equal(s["@type"], "BreadcrumbList")
  assert.deepEqual(s.itemListElement.map((i) => [i.position, i.name, i.item]), [[1, "Inicio", "https://innov.as/"], [2, "Industrias", "https://innov.as/industrias"]])
})
