# Datos de industria en gráficos: plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mostrar los datos de adopción de IA como gráficos en el plan del diagnóstico y en las páginas de industria.

**Architecture:** Un campo opcional `grafico` en cada dato viaja de la ficha del brain al plan y del plan al sitio. El sitio lo dibuja en el servidor con HTML y SVG. Las páginas de industria usan el mismo componente con datos copiados en su contenido.

**Tech Stack:** Sitio: Next.js, Tailwind, zod 3, `node --test`. Plataforma: Next.js, zod 4, vitest, biome.

**Spec:** `docs/superpowers/specs/2026-12-31-datos-graficos-design.md`. Textos exactos: `docs/superpowers/specs/2026-12-31-datos-graficos-textos.md`.

## Global Constraints

- Orden: sitio en producción, después plataforma en producción, después fichas del brain.
- pnpm, nunca npm. Sin dependencias nuevas y sin JavaScript en el cliente.
- `es` y `en` en el mismo commit. Español neutro con tuteo; el inglés dice AI Central.
- Sin —, emojis, ¡, ≈ ~ ±. Sin nombres de clientes.
- `PLAN_CONTRACT_VERSION` sigue en 2. Un plan sin `grafico` se ve igual que hoy.
- El sitio nunca deja de aceptar `grafico`, ni al volver atrás.
- Mergear, y escribir en el brain, solo con el OK explícito de Mati.
- No correr `pnpm test` y `pnpm build` a la vez en el sitio: chocan por `.next/types`.

## Review Focus

- Valores 0 y 100 en barras y puntos: 0 no dibuja nada y 100 no desborda. (Tarea 1)
- `ahora` menor que `antes`: `cambio` tiene que mostrar los dos totales sin romperse. (Tarea 1)
- Etiqueta o título largos a 390 px de ancho: se cortan en renglones, sin desplazamiento horizontal. (Tarea 2)
- Un plan con datos con y sin gráfico: no se pierde ninguno. (Tarea 1)
- El número 6 no cuenta como presente en un texto que dice "36%" o "6,8%". (Tareas 1 y 4)

---

## Parte A. Sitio (rama `feat/datos-graficos`)

### Task 1: Esquema y cálculo del gráfico

**Files:**
- Create: `lib/grafico.ts`, `tests/grafico.test.mjs`, `tests/fixtures/plan-con-graficos.json`
- Modify: `lib/plan-schema.ts` (ítem de `adopcion`), `tests/plan-schema.test.mjs`

**Interfaces:**
- Produces, en `lib/grafico.ts` (sin alias `@/`, para `node --test`):

```ts
export const FIGURAS = ["persona", "edificio", "escudo", "fabrica", "hospital"] as const
export const graficoSchema // unión por `tipo`, objetos estrictos
export type Grafico =
  | { tipo: "barras"; titulo: string; items: { etiqueta: string; valor: number }[] }
  | { tipo: "cambio"; titulo: string; antes: { anio: number; valor: number }; ahora: { anio: number; valor: number } }
  | { tipo: "proporcion"; titulo: string; figura: (typeof FIGURAS)[number]; cuenta: number; de: number }
export type DatoIndustria = { texto: string; fuente: string; url: string; anio: number; region: string; grafico?: Grafico }
export function porcentaje(valor: number, idioma: Locale): string           // 55.9 → "55,9%" / "55.9%"
// redondea los valores al entero más cercano; el número escrito conserva el decimal
export function puntosDeCambio(antes: number, ahora: number): ("lleno" | "anillo" | "vacio")[] // siempre 100
export function numerosEnTexto(g: Grafico, texto: string, idioma: Locale): boolean
export function separarDatos(datos: DatoIndustria[]): { conGrafico: (DatoIndustria & { grafico: Grafico })[]; sinGrafico: DatoIndustria[] }
```

- Topes: `titulo` 120 caracteres Unicode, `etiqueta` 60, `items` de 2 a 5, `valor` de 0 a 100 con un decimal como máximo, `de` de 3 a 10, `cuenta` entero de 1 a `de`, años enteros con `antes.anio < ahora.anio`.

- [ ] **Step 1: Escribir los tests que fallan**

```js
assert.equal(porcentaje(55.9, "es"), "55,9%")
assert.equal(porcentaje(55.9, "en"), "55.9%")
const cuenta = (a, b) => ["lleno", "anillo", "vacio"].map((t) => puntosDeCambio(a, b).filter((x) => x === t).length)
assert.deepEqual(cuenta(13, 44), [13, 31, 56])
assert.deepEqual(cuenta(44, 13), [13, 31, 56]) // baja: llenos hasta el menor, anillos hasta el mayor
assert.deepEqual(cuenta(0, 100), [0, 100, 0])
const barra = (valor) => ({ tipo: "barras", titulo: "T", items: [{ etiqueta: "A", valor }, { etiqueta: "B", valor: 50 }] })
assert.equal(numerosEnTexto(barra(6), "El 36% y el 50%", "es"), false)
assert.equal(numerosEnTexto(barra(6), "El 6,8% y el 50%", "es"), false)
assert.equal(numerosEnTexto(barra(6), "El 6% y el 50%.", "es"), true)
assert.equal(numerosEnTexto({ tipo: "proporcion", titulo: "T", figura: "escudo", cuenta: 6, de: 10 }, "Seis de cada diez", "es"), true)
```

`separarDatos` con uno de cada clase conserva los dos y su orden. En `plan-schema.test.mjs`: `plan-con-graficos.json` valida sin cambios. Rechaza `valor` 101, -1 y 55.95; un solo ítem; seis ítems; `cuenta` 11 de 10; `cuenta` 0; figura `robot`; tipo `torta`; un campo de más; `antes.anio` igual a `ahora.anio`; título de 121.

`plan-con-graficos.json` es `plan-valido.json` con cuatro datos: los tres de seguros (español, de los textos aprobados) y uno sin `grafico`.

- [ ] **Step 2: Correr y ver que fallan.** `node --test tests/grafico.test.mjs tests/plan-schema.test.mjs`. Esperado: no existe `lib/grafico.ts`.
- [ ] **Step 3: Implementar `lib/grafico.ts` y sumar `grafico: graficoSchema.optional()` al ítem de `adopcion`.** El decimal se controla con `Math.round(v * 10) === v * 10` y tolerancia de 1e-9.
- [ ] **Step 4: Correr y ver que pasan.** El mismo comando y `pnpm exec tsc --noEmit`.
- [ ] **Step 5: Commit.** `feat: el plan acepta gráficos en los datos de industria`

### Task 2: Tarjetas y plan

**Files:**
- Create: `components/datos/grafico.tsx`, `components/datos/tarjetas.tsx`, `components/datos/figuras.tsx`
- Create: `tests/plataforma-simulada.mjs`, `tests/plan-graficos.int.mjs`
- Modify: `components/plan/industria.tsx`, `package.json` (script `test:plan`)

**Interfaces:**
- Consumes: todo lo de la Tarea 1.
- Produces: `<TarjetasDatos datos={(DatoIndustria & { grafico: Grafico })[]} idioma={Locale} fuente={string} nuevaPestana={string} />`

Decisiones:
- Cada tarjeta es un `<figure>`: título en `h3`, dibujo, `texto` y fuente con año y región en `figcaption`. El dibujo lleva `aria-hidden`; el texto de abajo dice lo mismo.
- Fondo `bg-paper`, borde `border-line`. Relleno `teal`. Números y etiquetas en `ink`, nunca en verde.
- Grilla de dos columnas desde `md`. La primera tarjeta ocupa las dos si es `barras`. Si queda una sola al final, también las ocupa.
- `barras`: escala fija de 0 a 100, base recta y punta con radio de 4 px, sobre una pista pálida que llega a 100. En el teléfono la etiqueta va arriba.
- `cambio`: grilla de 10 por 10. Lleno, anillo de 2 px o punto pálido. Leyenda con los dos totales y su año; el actual, grande. Si el valor baja, los llenos llegan al actual y los anillos al anterior, y la leyenda lo sigue.
- `proporcion`: `de` figuras, las primeras `cuenta` llenas y el resto en contorno.
- En el plan: tarjetas arriba, los datos sin gráfico como lista debajo y "Qué suele frenar" abajo, a todo el ancho. Si ningún dato tiene gráfico, el marcado actual queda igual.

- [ ] **Step 1: Escribir el test que falla** en `tests/plan-graficos.int.mjs`. `plataforma-simulada.mjs` es un servidor `node:http` en 127.0.0.1:3390 que responde las dos fixtures de plan, cada una con su slug y la forma que lee `lib/paginas-cuenta-remotas.ts`. El sitio arranca con `ACCOUNT_PAGES_API_URL`, `ACCOUNT_PAGES_TENANT` y `ACCOUNT_PAGES_READ_SECRET` de prueba en la línea de comando, nunca en un `.env`. La página es `/central-ia/presentacion/<slug>`. El plan con gráficos responde 200 y su HTML contiene `76%`, `13%`, `44%`, los tres títulos y el texto del dato sin gráfico. El plan viejo no contiene `<figure`.
- [ ] **Step 2: Correr y ver que falla.** `pnpm build`; levantar la plataforma simulada y `pnpm start -p 3300`; `pnpm test:plan`.
- [ ] **Step 3: Implementar los componentes y el plan.**
- [ ] **Step 4: Correr y ver que pasa.** Los mismos comandos, más `pnpm test:endpoints` con el sitio levantado.
- [ ] **Step 5: Mirar el plan en el navegador** a 1440 y 390 px, en español e inglés, y una vez con un título de 120 caracteres y etiquetas de 60. `document.documentElement.scrollWidth` no supera el ancho de la ventana.
- [ ] **Step 6: Commit.** `feat: los datos de industria se ven como gráficos en el plan`

### Task 3: Páginas de industria, canon y skill

**Files:**
- Create: `components/industria/datos.tsx`
- Modify: `content/industrias/types.ts`, `content/industrias/es.ts`, `content/industrias/en.ts`, `app/[lang]/industrias/[industria]/page.tsx`, `tests/industrias.test.mjs`, `.claude/skills/industria-nueva/SKILL.md`

**Interfaces:**
- Consumes: `TarjetasDatos`, `DatoIndustria`, `graficoSchema`, `numerosEnTexto`.
- Produces: `PaginaIndustria.datos?: (DatoIndustria & { grafico: Grafico })[]`, de 2 a 4; `UiIndustrias.datosTitulo`, `fuente` y `nuevaPestana`.

- [ ] **Step 1: Escribir los tests que fallan** en `industrias.test.mjs`. `problemas()` saca `datos` del control de cifras y suma los suyos: gráfico válido, `url` que empieza con `https://`, `fuente`, `region` y `anio` presentes, y `numerosEnTexto` verdadero. Casos: una cifra en `dolores` sigue fallando; un dato sin fuente falla; un `valor` que no está en el texto falla. Seguros, salud y manufactura tienen `datos` en los dos idiomas, con los mismos tipos y valores en el mismo orden. Agroindustria no tiene.
- [ ] **Step 2: Correr y ver que fallan.** `node --test tests/industrias.test.mjs`
- [ ] **Step 3: Copiar los datos** del archivo de textos aprobados. `texto`, `fuente`, `url`, `anio` y `region` salen de la ficha del brain, con los dos párrafos corregidos. Salud lleva dos.
- [ ] **Step 4: Implementar la sección** entre `Hero` y `Dolores`, con fondo `soft`. Los índices salen de un contador: con datos van de "01" a "06"; sin datos, de "01" a "05".
- [ ] **Step 5: Actualizar la skill:** el campo `grafico`, qué tipo elegir, la excepción de cifras, `datos` como copia de la ficha, y que una ficha con `grafico` no se carga hasta que la plataforma lo acepte en producción.
- [ ] **Step 6: Verificar.** `pnpm test`; después `pnpm build` y `pnpm test:endpoints`; después las tres páginas y agroindustria en el navegador, en los dos idiomas, a 1440 y 390 px.
- [ ] **Step 7: Commit y PR.** `feat: gráficos con fuente en las páginas de industria`. Se le muestran las capturas a Mati. Merge solo con su OK.

---

## Parte B. Plataforma (repo `agents`, rama nueva desde `origin/main`, con el sitio ya en producción)

### Task 4: La ficha y el plan aceptan `grafico`

**Files:**
- Create: `lib/account-pages/plan-chart.ts`, `tests/account-pages/plan-chart.test.ts`, `tests/fixtures/plan-con-graficos.json` (copia exacta de la del sitio)
- Modify: `lib/account-pages/plan-contract.ts`, `lib/opportunity-reports/sheets/format.ts`, `lib/opportunity-reports/plan/assemble.ts`
- Test: `tests/account-pages/plan-contract.test.ts`, `tests/opportunity-reports/sheets-format.test.ts`, `tests/opportunity-reports/plan-assemble.test.ts`, `tests/opportunity-reports/sheet-research.test.ts`

**Interfaces:**
- Produces, en `plan-chart.ts` (solo imports relativos: lo carga el bundle de eve):

```ts
export const planChartSchema            // mismas reglas que graficoSchema del sitio, textos en un idioma
export const sheetChartSchema           // la misma forma, con titulo y etiqueta en { es, en }
export type PlanChart = z.infer<typeof planChartSchema>
export type SheetChart = z.infer<typeof sheetChartSchema>
export function chartInLanguage(chart: SheetChart, lang: "es" | "en"): PlanChart
export function chartNumbersInText(chart: PlanChart, text: string, lang: "es" | "en"): boolean
```

- [ ] **Step 1: Escribir los tests que fallan.**
  - Los casos válidos e inválidos de la Tarea 1, y la fixture compartida.
  - Una ficha con `grafico` hace ida y vuelta con `renderSheet` y `parseSheet`.
  - `checkSheet` avisa `adopcion[0].grafico: hay un número que no está en el texto` si falta en cualquiera de los dos idiomas.
  - `checkSheet` con `draft: true` avisa `adopcion[0].grafico: un borrador no lleva gráficos`.
  - `assemble` en `es` y `en` pasa el gráfico en su idioma. Si un número no coincide, el dato sale sin `grafico` y con su texto. Una ficha sin `grafico` da el mismo plan que hoy, sin la clave.
- [ ] **Step 2: Correr y ver que fallan.** `pnpm test -- tests/account-pages tests/opportunity-reports`
- [ ] **Step 3: Implementar.** `prose` sanea título y etiquetas igual que el resto. El esquema que se le pide al modelo en `sheet-research.ts` no cambia.
- [ ] **Step 4: Verificar.** Los mismos tests, `pnpm typecheck` y `biome check` sobre los archivos tocados (no `lint:fix`, que reformatea archivos ajenos).
- [ ] **Step 5: Documentar** el campo en `docs/dominios/informe-oportunidades.md`, sección 3, y subir versión y CHANGELOG. `pnpm docs:check` en verde.
- [ ] **Step 6: Commit y PR,** con su fila en `docs/decisiones/prs.md`. Sin migración. Merge solo con el OK de Mati.

---

## Parte C. Brain (con la plataforma ya en producción)

### Task 5: Fichas con gráficos

- [ ] **Step 1: Armar las cinco fichas** con los textos aprobados, sobre la revisión vigente de cada página. `parseSheet` y `checkSheet` de `origin/main` sin problemas.
- [ ] **Step 2: Mostrarle a Mati el cambio de cada página** y esperar su OK.
- [ ] **Step 3: Cargar seguros,** releerla y comparar. Mati hace un diagnóstico real de seguros: el plan muestra los tres gráficos.
- [ ] **Step 4: Cargar las otras cuatro,** la genérica al final. Releer cada una.
- [ ] **Step 5: Actualizar** `marketing/industrias/*` con la sección nueva, con OK de Mati.
