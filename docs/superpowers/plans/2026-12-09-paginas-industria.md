# Páginas por industria, parte 1: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sección `/industrias` (`/en/industries`) con índice y páginas por industria, la skill `industria-nueva`, y agroindustria como primera industria.

**Architecture:** Los slugs de cada industria viven en `lib/i18n.ts` (sin imports, cargable por node) y resuelven ruta pública ↔ ruta interna `/industrias/<slug-es>`, como el blog pero con slug traducido. El contenido va en `content/industrias/{es,en,index}.ts`; la página reusa la consola de `components/cerebro-historia`. La primera industria se escribe corriendo los pasos de la skill, con el OK de Mati sobre los textos.

**Tech Stack:** Next 16.3 App Router (leer `node_modules/next/dist/docs/` antes de escribir rutas), TypeScript, Tailwind, node --test.

**Spec:** `docs/superpowers/specs/2026-12-09-paginas-industria-design.md`

## Global Constraints

- Worktree nuevo desde `origin/main` (incluye site#44, el informe): `/Users/mok/Sites/innovas/site-industrias`, rama `feat/paginas-industria`.
- Todo texto visible en `es.ts` y `en.ts` en el mismo commit. Español neutro con tuteo; inglés escrito como original; en inglés el producto es AI Central.
- Canon de texto: sin guion largo (—), sin emojis, sin ¿ ni ¡, sin ≈ ~ ±, en afirmativo. Ninguna cifra salvo el precio del Radar (USD 1.500); la consola es ejemplo rotulado «Ejemplo ilustrativo · datos inventados» / «Illustrative example · made-up data». Ningún cliente ni prospect nombrado.
- Rutas: índice `/industrias` y `/en/industries`; industria `/industrias/<slug-es>` y `/en/industries/<slug-en>`; ruta interna `/industrias/<slug-es>`.
- CTA principal al informe (`pathFor("/informe", locale)`), secundario a `/contacto`.
- JSON-LD de la industria: `FAQPage` (mismo texto visible) y `BreadcrumbList` (Inicio, Industrias, la industria).
- Commits con prefijo `feat:`/`docs:` y la línea `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. PR al final; nunca merge.
- Escrituras en el brain solo con `brain_upsert` después de mostrar el texto y recibir el OK de Mati.

## Review Focus

1. Un slug desconocido en cualquiera de los dos idiomas da 404, nunca la home ni un redirect en loop (Task 1 y Task 3).
2. El selector de idioma en una industria lleva a la gemela con el slug traducido, también desde la ruta interna del prerender (Task 1: `counterpart`/`publicPath`).
3. El slug en español bajo `/en` (`/en/industrias/<es>`) redirige a `/en/industries/<en>`; el slug en inglés sin `/en` da 404 (Task 1).
4. Las preguntas del JSON-LD son exactamente las visibles (Task 3: el schema se arma desde el mismo array que se renderiza).
5. Un hub del blog sin industria asociada no muestra link, y una industria sin hub no muestra «artículos» (Task 5).

---

### Task 1: Rutas de industrias en `lib/i18n.ts`

**Files:**
- Modify: `lib/i18n.ts`
- Test: `tests/i18n.test.mjs`

**Interfaces:**
- Produces:
  - `export type Industria = { es: string; en: string }`
  - `export const INDUSTRIAS: readonly Industria[] = []` (se llena en Task 7)
  - `routes` suma `{ key: "/industrias", es: "/industrias", en: "/en/industries" }`
  - `export function esIndustria(key: string, industrias: readonly Industria[] = INDUSTRIAS): boolean` (key `/industrias/<es>` con `<es>` en la lista)
  - `resolvePath(pathname, industrias = INDUSTRIAS)`, `pathFor(key, locale, industrias = INDUSTRIAS)`, `counterpart(pathname, to, industrias = INDUSTRIAS)`, `publicPath(pathname, industrias = INDUSTRIAS)`: segundo/tercer parámetro opcional para inyectar la lista en tests. Los llamadores actuales no cambian.

- [ ] **Step 1: Tests que fallan.** En `tests/i18n.test.mjs`, con `const IND = [{ es: "seguros", en: "insurance" }]`:

```js
test("industrias: índice en el mapa", () => {
  assert.deepEqual(resolvePath("/industrias"), { locale: "es", key: "/industrias" })
  assert.deepEqual(resolvePath("/en/industries"), { locale: "en", key: "/industrias" })
})
test("industrias: slug traducido por idioma", () => {
  assert.deepEqual(resolvePath("/industrias/seguros", IND), { locale: "es", key: "/industrias/seguros" })
  assert.deepEqual(resolvePath("/en/industries/insurance", IND), { locale: "en", key: "/industrias/seguros" })
  assert.deepEqual(resolvePath("/en/industries/insurance/", IND), { locale: "en", key: "/industrias/seguros" })
  assert.equal(pathFor("/industrias/seguros", "en", IND), "/en/industries/insurance")
  assert.equal(pathFor("/industrias/seguros", "es", IND), "/industrias/seguros")
})
test("industrias: redirects y 404", () => {
  assert.deepEqual(resolvePath("/en/industrias/seguros", IND), { redirect: "/en/industries/insurance" })
  assert.deepEqual(resolvePath("/es/industrias/seguros", IND), { redirect: "/industrias/seguros" })
  assert.equal(resolvePath("/industrias/insurance", IND), null)
  assert.equal(resolvePath("/industries/insurance", IND), null)
  assert.equal(resolvePath("/en/industries/seguros", IND), null)
  assert.equal(resolvePath("/industrias/otra", IND), null)
  assert.equal(resolvePath("/en/industries/otra", IND), null)
})
test("industrias: gemela desde la URL pública y desde la ruta interna del prerender", () => {
  assert.equal(counterpart("/industrias/seguros", "en", IND), "/en/industries/insurance")
  assert.equal(counterpart("/en/industries/insurance", "es", IND), "/industrias/seguros")
  assert.equal(counterpart("/en/industrias/seguros", "es", IND), "/industrias/seguros")
  assert.equal(publicPath("/en/industrias/seguros", IND), "/en/industries/insurance")
})
test("industrias: slugs únicos y con forma válida", () => {
  const forma = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
  for (const lado of ["es", "en"]) {
    const slugs = INDUSTRIAS.map((i) => i[lado])
    assert.equal(new Set(slugs).size, slugs.length)
    for (const s of slugs) assert.match(s, forma)
  }
})
```

- [ ] **Step 2:** `node --test tests/i18n.test.mjs` → FAIL (no existen `INDUSTRIAS` ni las rutas).
- [ ] **Step 3: Implementar.** En `resolvePath`, rama `/en`: `/en/industries/<x>` resuelve si `<x>` es un `en` de la lista; `/en/industrias/<x>` redirige si `<x>` es un `es` de la lista. Rama española: `/industrias/<x>` resuelve si `<x>` es un `es`. Antes de esto, tal como hoy, las rutas fijas (el índice). `pathFor` traduce keys de industria con la lista; para una key de industria desconocida devuelve la home del idioma (mismo criterio que hoy). `counterpart` y `publicPath` pasan la lista. `localeRedirect` y `hreflangFor` quedan como están (usan las funciones con la lista por defecto).
- [ ] **Step 4:** `npm test` → PASS (incluye typecheck).
- [ ] **Step 5: Commit** `feat: rutas de industrias con slug traducido por idioma`.

### Task 2: Contenido y canon de industrias

**Files:**
- Create: `content/industrias/types.ts`, `content/industrias/es.ts`, `content/industrias/en.ts`, `content/industrias/index.ts`
- Create: `tests/industrias.test.mjs`, `tests/fixtures/industria-valida.json`
- Modify: `tests/contenido.test.mjs` (sumar `"industrias"` a `modulos`)

**Interfaces:**
- Consumes: `INDUSTRIAS` (Task 1); `PresentacionCuenta["consola"]` de `content/cuentas/types.ts`.
- Produces, en `content/industrias/types.ts`:

```ts
export type ItemTexto = { titulo: string; texto: string }
export type PaginaIndustria = {
  clave: string                  // = slug español de INDUSTRIAS, igual en es.ts y en.ts
  blog?: string                  // vertical del hub del blog del mismo rubro (lib/blog-schema VERTICALS)
  nombre: string                 // índice y breadcrumb
  resumen: string                // una línea para el índice
  meta: { titulo: string; descripcion: string }  // descripción 120 a 160 caracteres
  h1: string
  respuesta: string              // párrafo citable, 2 o 3 frases; no empieza con "IA"/"AI"
  dolores: { titulo: string; items: ItemTexto[] }                                   // 4 a 6
  procesos: { titulo: string; bajada?: string; areas: { nombre: string; tareas: string[]; skill: string }[] } // 2 a 5 áreas
  consola: ConsolaCuenta         // type ConsolaCuenta = PresentacionCuenta["consola"] (import type); 3 o 4 skills
  decisiones: { titulo: string; bajada?: string; rotuloHoy: string; rotuloCon: string; items: { titulo: string; hoy: string; con: string }[] } // 3 a 5
  implementacion: { titulo: string; texto: string; fases: ItemTexto[] }             // 4: Radar, Ola 0, Ola 1, Ola 2
  faq: { titulo: string; items: { pregunta: string; respuesta: string }[] }         // 6 a 8
  cierre: { titulo: string; texto: string }
}
export type UiIndustrias = {
  indice: { titulo: string; bajada: string; eyebrow: string }
  breadcrumbInicio: string
  ctaInforme: string
  ctaReunion: string
  verArticulos: string           // link de la industria al hub del blog
  verIndustria: string           // link del hub del blog a la industria
}
export type ContenidoIndustrias = { ui: UiIndustrias; lista: PaginaIndustria[] }
```

  `es.ts` y `en.ts` exportan `industrias: ContenidoIndustrias` con `lista: []` (Task 7 la llena) y solo `import type` (los carga node). `index.ts`: `industrias = { es, en }` y `export function industriaPorClave(locale: Locale, clave: string): PaginaIndustria | undefined`.

- [ ] **Step 1: Tests que fallan** en `tests/industrias.test.mjs`, importando `../content/industrias/es.ts`, `../content/industrias/en.ts` e `INDUSTRIAS` de `../lib/i18n.ts`. Una función `problemas(pagina, idioma)` devuelve la lista de violaciones:
  - rangos: dolores 4 a 6, áreas 2 a 5 (cada una con al menos 2 tareas), skills de consola 3 o 4, decisiones 3 a 5, fases exactamente 4, faq 6 a 8; `meta.descripcion` entre 120 y 160 caracteres;
  - canon en todo string (recorrido recursivo): sin `—`, sin `/\p{Extended_Pictographic}/u`, sin `¿` ni `¡`, sin `≈ ~ ±`, sin `Alidot|Estudio Spota|Lagomarsino|O'Keefe|Swiss Medical|Welttechnik|Prüne`;
  - cifras: fuera de `consola`, ningún dígito salvo dentro de `USD 1.500` (es) o `USD 1,500` (en);
  - `consola.rotulo` es el rótulo de ejemplo del idioma;
  - en inglés no aparece `Central IA`; en español no aparece `AI Central`;
  - `respuesta` no empieza con `IA`/`AI`.

```js
test("la fixture válida no tiene problemas", () => assert.deepEqual(problemas(fixture, "es"), []))
test("detecta guion largo, ¿, cifras fuera de la consola y faq corta", () => {
  const mala = structuredClone(fixture)
  mala.dolores.items[0].texto = "Tarda — mucho"; mala.h1 = "¿IA?"; mala.respuesta = "Ahorra 30 horas."
  mala.faq.items = mala.faq.items.slice(0, 3)
  const p = problemas(mala, "es")
  for (const frag of ["—", "¿", "cifra", "faq"]) assert.ok(p.some((x) => x.includes(frag)), frag)
})
test("es y en tienen las mismas claves, en el orden de INDUSTRIAS", () => {
  assert.deepEqual(es.lista.map((p) => p.clave), INDUSTRIAS.map((i) => i.es))
  assert.deepEqual(en.lista.map((p) => p.clave), INDUSTRIAS.map((i) => i.es))
})
test("cada industria publicada cumple el canon", () => {
  for (const p of es.lista) assert.deepEqual(problemas(p, "es"), [], p.clave)
  for (const p of en.lista) assert.deepEqual(problemas(p, "en"), [], p.clave)
})
```

  La fixture `tests/fixtures/industria-valida.json` es una industria ficticia en español que cumple todo (mensajes de `problemas` en español y nombrando el campo: «cifra», «faq», el carácter prohibido).
- [ ] **Step 2:** `node --test tests/industrias.test.mjs` → FAIL.
- [ ] **Step 3:** Crear los tipos, `es.ts`/`en.ts` (con los textos de `ui` en los dos idiomas) e `index.ts`; sumar `"industrias"` a `modulos` en `tests/contenido.test.mjs`.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5: Commit** `feat: contenido y canon de las páginas de industria`.

### Task 3: Página de una industria

**Files:**
- Create: `app/[lang]/industrias/[industria]/page.tsx`, `components/industria/*.tsx` (secciones)
- Modify: `lib/json-ld.ts` (breadcrumb), `tests/json-ld.test.mjs`

**Interfaces:**
- Consumes: `industriaPorClave`, `industrias[locale].ui` (Task 2); `INDUSTRIAS`, `pathFor` (Task 1); `faqSchema` de `lib/schema.ts`; `buildBlogMetadata` de `lib/blog-metadata.ts` (sirve para cualquier ruta dinámica: key, título, descripción); `Consola` de `components/cerebro-historia/consola.tsx`; `JsonLd`, `Hero`, `PageSection` existentes.
- Produces: `export function breadcrumbSchema(items: { name: string; url: string }[]): Record<string, unknown>` en `lib/json-ld.ts` (`BreadcrumbList`, `position` desde 1, URLs absolutas que recibe tal cual).

- [ ] **Step 1: Test que falla** en `tests/json-ld.test.mjs`:

```js
test("breadcrumbSchema numera desde 1 y conserva las URLs", () => {
  const s = breadcrumbSchema([{ name: "Inicio", url: "https://innov.as/" }, { name: "Industrias", url: "https://innov.as/industrias" }])
  assert.equal(s["@type"], "BreadcrumbList")
  assert.deepEqual(s.itemListElement.map((i) => [i.position, i.name, i.item]), [[1, "Inicio", "https://innov.as/"], [2, "Industrias", "https://innov.as/industrias"]])
})
```

- [ ] **Step 2:** `node --test tests/json-ld.test.mjs` → FAIL. **Step 3:** implementar `breadcrumbSchema`. **Step 4:** PASS.
- [ ] **Step 5: La página.** `generateStaticParams` devuelve `INDUSTRIAS.map((i) => ({ industria: i.es }))` (leer en los docs de Next cómo convive con el segmento `[lang]` y `next/root-params`, como hace `app/[lang]/blog/[vertical]/page.tsx`). Industria sin contenido para el idioma: `notFound()`. Metadata con `buildBlogMetadata({ key: "/industrias/<clave>", locale, title: meta.titulo, description: meta.descripcion })`. Orden de secciones del spec: H1 + `respuesta` + CTA informe; dolores; procesos por área; `<Consola sistema={locale === "en" ? "AI Central" : "Central IA"} consola={p.consola} colores={["#5CC4B0", "#D4F36B", "#8FB8FF", "#F2A65A"]} />`; decisiones; implementación; FAQ visible; cierre con CTA informe y reunión; si `p.blog`, link `ui.verArticulos` a `pathFor("/blog/<blog>", locale)`. JSON-LD: `faqSchema(p.faq.items.map(i => ({ question: i.pregunta, answer: i.respuesta })))` y `breadcrumbSchema` con Inicio (`/`), Industrias (`/industrias`) y la industria. Un solo `<h1>`; cada sección con su `<h2>`. Visual con el sistema del sitio (`Hero`, `PageSection`, clases existentes; skill `innov-design-system` si hace falta).
- [ ] **Step 6:** `npm test` y `npm run build` → PASS (con `lista` vacía la ruta compila sin páginas; la verificación en navegador es en Task 7).
- [ ] **Step 7: Commit** `feat: página de una industria con faq y breadcrumb`.

### Task 4: Índice de industrias y footer

**Files:**
- Create: `app/[lang]/industrias/page.tsx`
- Modify: `content/seo/es.ts`, `content/seo/en.ts` (entrada `"/industrias"`), `content/global/es.ts`, `content/global/en.ts` (link «Industrias» / «Industries» en la columna Sitemap)

**Interfaces:**
- Consumes: `buildMetadata("/industrias", locale)` de `lib/metadata.ts`; `industrias[locale]` (Task 2); `breadcrumbSchema` (Task 3).

- [ ] **Step 1:** Entradas de SEO: es `title: "IA por industria: dónde rinde en cada rubro | INNOV.AS"`, en `title: "AI by industry: where it pays off in each sector | INNOV.AS"`; descripciones de 120 a 160 caracteres en el mismo tono que `/blog`.
- [ ] **Step 2:** La página: `Hero` con `ui.indice`, la lista de industrias (nombre, resumen, link a `pathFor("/industrias/<clave>", locale)`) en el orden de `lista`, JSON-LD `CollectionPage` (como el hub del blog) y `breadcrumbSchema` (Inicio, Industrias). Con la lista vacía muestra solo el hero.
- [ ] **Step 3:** Link en el footer, español e inglés.
- [ ] **Step 4:** `npm test` (los tests de `contenido` validan hrefs por idioma) y `npm run build` → PASS.
- [ ] **Step 5: Commit** `feat: índice de industrias y link en el footer`.

### Task 5: Sitemap, llms.txt y enlace desde el blog

**Files:**
- Modify: `app/sitemap.ts`, `public/llms.txt`, `public/en/llms.txt`, `tests/llms-txt.test.mjs`, `app/[lang]/blog/[vertical]/page.tsx`

**Interfaces:**
- Consumes: `INDUSTRIAS`, `pathFor`, `hreflangFor` (Task 1); `industrias[locale].lista` y `ui.verIndustria` (Task 2).

- [ ] **Step 1: Test que falla** en `tests/llms-txt.test.mjs`, para cada archivo: existe la sección `## Industrias` (es) / `## Industries` (en) y su primer ítem enlaza `https://innov.as/industrias` / `https://innov.as/en/industries`.
- [ ] **Step 2:** FAIL. **Step 3:** sumar la sección a los dos `llms.txt` con el formato de lista de links que exige el test existente (una línea: «cuándo derivar acá»). **Step 4:** PASS.
- [ ] **Step 5:** Sitemap: una entrada por industria y por idioma con `entry("/industrias/<es>", locale)` (el índice entra solo, ya está en `routes`).
- [ ] **Step 6:** Hub del blog: si alguna industria tiene `blog === vertical`, un link `ui.verIndustria` a su página bajo el hero; si no, nada.
- [ ] **Step 7:** `npm test` y `npm run build` → PASS. **Commit** `feat: industrias en el sitemap, llms.txt y hubs del blog`.

### Task 6: La skill `industria-nueva`

**Files:**
- Create: `.claude/skills/industria-nueva/SKILL.md`

- [ ] **Step 1:** Escribir la skill con frontmatter (`name: industria-nueva`, `description` que se dispare con «sumá la industria X», «página de industria para X»). Cuerpo: los 8 pasos de la sección «La skill» del spec, apuntando al spec y a `marketing/mensajes-innovas` en vez de copiar reglas, más la lista exacta de lo que se toca por industria:
  1. `comercial/verticales/<vertical>` (crear solo si no existe, formato de `comercial/verticales/00-rules`) y `marketing/industrias/<vertical>` en el brain, con OK. En el brain se usa el slug del vertical (`agroindustria-granos`); el del sitio puede ser más corto (`agroindustria`);
  2. `INDUSTRIAS` en `lib/i18n.ts` (`{ es, en }`, al final);
  3. la entrada en `content/industrias/es.ts` y `en.ts` (misma `clave`, mismo orden);
  4. un ítem en la sección de industrias de `public/llms.txt` y `public/en/llms.txt`;
  5. `npm test`, `npm run build`, y ver `/industrias/<es>` y `/en/industries/<en>` en el navegador;
  6. textos en orden legible para el OK; rama `feat/industria-<slug>`, commit, PR contra `main`, nunca merge;
  7. con el PR mergeado, el link publicado en `marketing/industrias/<slug>`.
- [ ] **Step 2:** `git check-ignore -v .claude/skills/industria-nueva/SKILL.md` → sin salida (no ignorado).
- [ ] **Step 3: Commit** `docs: skill para sumar una industria nueva`.

### Task 7: Agroindustria, primera industria

Corre los pasos de la skill de Task 6. Tiene una pausa con Mati: el executor no escribe en el brain ni da por buenos los textos sin su OK.

**Files:**
- Modify: `lib/i18n.ts` (`INDUSTRIAS`), `content/industrias/es.ts`, `content/industrias/en.ts`, `public/llms.txt`, `public/en/llms.txt`
- Brain: crea `marketing/industrias/agroindustria-granos`; lee `comercial/verticales/agroindustria-granos` (no se modifica).

- [ ] **Step 1:** Leer `comercial/verticales/agroindustria-granos`, `marketing/mensajes-innovas`, `producto/innovas-central-ia` y `comercial/reglas-propuestas`; investigar el rubro en la web (procesos por área, tareas que se repiten, decisiones de criterio, cómo lo busca la gente en español y en inglés).
- [ ] **Step 2:** Redactar `marketing/industrias/agroindustria-granos` (términos de búsqueda, áreas y procesos, skills de ejemplo, decisiones, preguntas, fuentes, bitácora). **Pausa:** mostrarla a Mati y subirla con `brain_upsert` solo con su OK.
- [ ] **Step 3:** Slugs: `{ es: "agroindustria", en: "agribusiness" }` salvo que la investigación muestre un término claramente más buscado; `blog: "agroindustria-granos"`.
- [ ] **Step 4:** Escribir la entrada en `es.ts` y `en.ts` y el ítem de los dos `llms.txt`. `npm test` → PASS (el canon corre sobre la industria real).
- [ ] **Step 5:** `npm run build`; con el dev server (`npm run dev`, puerto 3300) verificar en el navegador: `/industrias`, `/industrias/agroindustria`, `/en/industries/agribusiness`, el selector de idioma entre las dos, `/en/industrias/agroindustria` redirige, `/industrias/otra` da 404, el link al hub del blog y desde el hub, y en el HTML los JSON-LD `FAQPage` y `BreadcrumbList` y los `hreflang`.
- [ ] **Step 6: Pausa:** mostrar a Mati los textos en español en orden legible; ajustar hasta el OK.
- [ ] **Step 7: Commit** `feat: página de industria agroindustria`.

### Cierre

- [ ] Push de `feat/paginas-industria` y PR contra `main` con el resumen y el link a `marketing/industrias/agroindustria-granos`. Nunca merge. Con el PR mergeado, actualizar el link publicado en esa página del brain (con OK).
