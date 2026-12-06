import { test } from "node:test"
import assert from "node:assert/strict"
import { serializeJsonLd } from "../lib/json-ld.ts"

test("serializeJsonLd: un título con </script> no cierra el script", () => {
  const out = serializeJsonLd({ headline: "</script><script>alert(1)</script>" })
  assert.ok(!out.includes("</script"))
  assert.ok(!out.includes("<"))
  assert.equal(JSON.parse(out).headline, "</script><script>alert(1)</script>")
})
