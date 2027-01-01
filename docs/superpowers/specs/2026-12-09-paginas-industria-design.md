# Páginas por industria para SEO y AEO

Fecha: 2026-12-09. Aprobado por: Mati, 2026-12-09.

## Para qué

Páginas de venta indexables en innov.as, una por industria: «IA para aseguradoras», «IA para distribuidoras mayoristas». Las encuentra quien busca en Google o le pregunta a una IA cómo aplicar IA en su rubro. Terminan en el informe de oportunidades o en una reunión.

No hace falta experiencia previa en cada industria. Lo que se afirma es lo que hace INNOV.AS (el brain, las entrevistas, la normalización de datos, las skills, el gobierno), aplicado a los procesos y tareas clave del rubro, que salen de investigar el sector. Se suman industrias de a una, a medida que se salen a buscar, con una skill que ordena el trabajo.

## Objetivos

- Una sección nueva `/industrias` (`/en/industries`) con una página por industria y un índice.
- Cada página responde lo que se busca: un H1 con el término, un párrafo de respuesta citable, procesos concretos por área, decisiones, implementación y preguntas frecuentes con schema.
- Cada industria nace primero en el brain: su página de vertical (`comercial/verticales/<slug>`) y el material del sitio (`marketing/industrias/<slug>`). El sitio se escribe desde ahí.
- Una skill de Claude Code en el repo del sitio que lleva una industria nueva de la investigación al PR.

## Fuera de alcance

- Sumar la industria nueva a la lista de verticales del informe de oportunidades o del blog. Una industria nueva usa la plantilla «otro» del informe hasta que se decida sumarla; eso es otro trabajo, en la plataforma.
- Servir las páginas desde la plataforma o publicarlas sin deploy (camino B, descartado).
- Casos de clientes, logos o testimonios. No hay autorización para nombrar clientes.

## Lo que haría que falle aunque funcione

- Afirmar cosas de una empresa del rubro, cifras sin fuente o casos inventados. El canon lo prohíbe y en una página pública daña más que en una plantilla.
- Páginas hechas con molde: la misma página con el rubro cambiado. Para Google es contenido delgado y para el lector no vende. Cada industria tiene procesos, tareas, vocabulario y preguntas propias.
- Títulos de relato en lugar de lo que la gente busca.
- Que la página de industria y el hub del blog del mismo rubro compitan por la misma búsqueda.

## Enfoques considerados

- **A. Sección nueva en el código del sitio (elegido).** Contenido en `content/industrias/{es,en}.ts`, rutas propias, una industria por PR. Es lo mejor para SEO (estático), sigue el patrón del sitio (los textos en `es.ts` y `en.ts` en el mismo commit) y cada industria pasa por revisión. El costo es un PR y un deploy por industria, que con el ritmo de a una no pesa.
- **B. Páginas servidas por la plataforma, publicadas por MCP.** Escala sin deploy, pero pide construir un tipo de contenido nuevo en la plataforma antes de la primera industria. Descartado por ahora.
- **C. El hub del blog como página de la industria.** Una sola página por rubro, pero la venta queda dentro del blog y los verticales del blog son una lista fija. Descartado.

Formato: se consideró usar tal cual el relato de las páginas de cuenta (`components/cerebro-historia`). El texto se renderiza en el servidor, así que se indexa, pero los títulos son frases de relato, no hay bloques citables ni preguntas frecuentes, y le habla a alguien que ya pidió algo. Se eligió un híbrido: la estructura de una página de búsqueda, con el lenguaje visual y algunos bloques del relato.

## Rutas y estructura del sitio

- Índice: `/industrias` y `/en/industries`. Lista las industrias con su nombre, una línea y el link. Indexable.
- Industria: `/industrias/<slug-es>` y `/en/industries/<slug-en>`. El slug va traducido en cada idioma y lo define el contenido de la industria (por ejemplo `aseguradoras` e `insurance`). Las dos son gemelas para el selector de idioma y para hreflang.
- Las rutas se resuelven desde la lista de industrias del contenido, con el mismo mecanismo de `lib/i18n.ts` (ruta en español como clave, `pathFor`, `hreflangFor`). Una industria que no está en la lista da 404.
- Las industrias entran al sitemap con sus dos idiomas, y el índice también.
- Link a `/industrias` en el footer. El menú principal no cambia.
- Enlaces cruzados: si existe el hub del blog del mismo rubro (`/blog/<vertical>`), la página de industria lo enlaza («Artículos sobre el rubro») y el hub enlaza a la página de industria. Así no compiten: la industria vende, el hub agrupa artículos.

## La página de una industria

En este orden:

1. **H1** con el término buscado: «IA para aseguradoras». En inglés, «AI for insurance companies» o el término que dé la investigación.
2. **Párrafo de respuesta**, 2 o 3 frases que se entienden solas: qué hace INNOV.AS en una empresa del rubro y qué cambia. Es el bloque que una IA cita. CTA principal debajo.
3. **H2 «Dónde se va el tiempo en <rubro>»**: 4 a 6 dolores, un párrafo corto cada uno, en tono «suele pasar» (madurez `hipotesis` de las reglas de verticales) salvo que el vertical sea `campo` o `validado`.
4. **H2 «Qué procesos se pueden automatizar»**, por área del rubro (por ejemplo siniestros, suscripción, comercial). Cada área: las tareas concretas y cómo las toma una skill, con la persona que aprueba lo que sale hacia afuera.
5. **Consola de skills**, el componente animado de las páginas de cuenta, con 3 o 4 skills del rubro. Rotulada «Ejemplo ilustrativo · datos inventados».
6. **H2 de decisiones**: 3 a 5 decisiones de hoy contra con Central IA, las que dependen del criterio de alguien y se resuelven solas cuando ese criterio queda escrito.
7. **H2 «Cómo se implementa»**: el brain, las entrevistas para escribir el criterio, la normalización de datos, y las fases Radar, Ola 0, 1 y 2. Se cuenta el proceso, sin valores: el precio del Radar no va en estas páginas (decisión de Mati, 2027-01-01).
8. **H2 «Preguntas frecuentes»**: 6 a 8 preguntas reales del rubro, que salen de la investigación (cómo lo pregunta la gente), con respuestas cortas que se sostienen solas.
9. **Cierre** con el CTA al informe y el secundario a la reunión.

Después de los datos del rubro va la invitación al quiz: en qué punto está la empresa y qué oportunidad tomar primero, con las oportunidades de la ficha de ese rubro.

Los títulos de las secciones dicen lo que se busca; la bajada puede tener el tono del relato. Visualmente sigue el sistema de innov.as (skill `innov-design-system`) y reusa lo que haya en `components/cerebro-historia` (la consola; el bloque de hoy contra Central IA si sirve).

**CTA.** El principal lleva al informe de oportunidades (`/informe`, `/en/report`, o las rutas que defina site#44). Si al publicar la primera industria site#44 todavía no está mergeado, el CTA va a `/contacto` y se cambia al mergear. El secundario es la reunión (`/contacto`).

**Metadata y schema.**
- `title`: «IA para <rubro> | INNOV.AS», o la variante que dé la investigación. `description` de 150 a 160 caracteres con el término.
- `alternates` con canonical y hreflang, como `lib/metadata.ts`.
- JSON-LD: `FAQPage` con las preguntas de la sección 8 (mismo texto visible), y `BreadcrumbList` (Inicio, Industrias, la industria). Con las funciones de `lib/schema.ts` y `lib/json-ld.ts`.

## El contenido

`content/industrias/{es,en,index}.ts`, con un tipo en `content/types.ts`. Cada industria declara su slug en cada idioma, el vertical del brain del que sale (si tiene hub en el blog, el mismo slug que el blog), y los textos de cada sección. El índice lista las industrias en el orden en que se publicaron.

Reglas de texto (canon de `marketing/mensajes-innovas` y del sitio):

- Español neutro con tuteo; inglés escrito como original; en inglés el producto es AI Central.
- Sin guion largo, sin emojis, sin ¿ ni ¡, sin símbolos de aproximación, en afirmativo.
- Ninguna cifra, tampoco el precio del Radar. Ningún cliente ni prospect nombrado. Ningún sistema por marca en los dolores (ERP, CRM, core en genérico).
- Lo que se afirma es lo que hace INNOV.AS. Lo del rubro se dice como lo que suele pasar.
- La palabra IA no abre el párrafo de respuesta.

Tests (node --test, como el resto del sitio): las dos listas de idiomas tienen las mismas industrias, los slugs son únicos y válidos, cada industria tiene todas las secciones con los rangos de cantidad de arriba, y ningún texto rompe el canon (guion largo, emojis, ¿ ¡, nombres vetados). Más los de rutas (ida y vuelta de `pathFor` en los dos idiomas, 404 de un slug desconocido) y sitemap.

## El brain

Cada industria tiene dos páginas:

- **`comercial/verticales/<slug>`**: la página de vertical de siempre, con el formato y los topes de `comercial/verticales/00-rules` (ficha corta, tabla de dolores con ids estables, anclas, anti temas, líneas probadas; 8 KB). Si el vertical ya existe, se usa y no se toca; si no, se crea con madurez `hipotesis` y evidencia `sector`. La lee el outreach, por eso no crece con el material del sitio.
- **`marketing/industrias/<slug>`**: el material de la página del sitio, que no entra en el vertical por su tope. Términos de búsqueda en cada idioma, áreas y procesos del rubro con sus tareas, las skills de ejemplo, las decisiones, las preguntas frecuentes, las fuentes de la investigación, el link a la página publicada y la bitácora.

Toda escritura en el brain se hace con `brain_upsert` después de mostrarle el texto a la persona y recibir su OK.

## La skill

`.claude/skills/industria-nueva/SKILL.md` en el repo del sitio, versionado (el `.gitignore` no lo excluye; se verifica con `git check-ignore`). Se invoca con el rubro («sumá la industria de laboratorios»). Pasos:

1. **Brain primero.** `brain_search` y `brain_list` de `comercial/verticales` y `marketing/industrias`: si el rubro ya existe, se parte de ahí.
2. **Investigar el rubro** con búsqueda web: cómo gana plata, procesos y tareas clave por área, qué se repite, qué depende del criterio de alguien, regulación que lo condiciona, y cómo lo busca la gente (términos y preguntas, en español y en inglés). Fuentes anotadas.
3. **Escribir las páginas del brain** (las dos de arriba), mostrarlas y subirlas con OK.
4. **Escribir el contenido del sitio** en `content/industrias/{es,en}.ts`, contra las reglas de texto.
5. **Verificar**: tests, typecheck y build; ver la página en el navegador en los dos idiomas.
6. **Mostrar los textos** en español en orden legible y ajustar hasta el OK.
7. **Rama, commit y PR** contra `main` (`feat: página de industria <rubro>`), con el link a la página del brain en la descripción. Nunca merge.
8. **Cerrar el brain**: con el PR mergeado, el link publicado en `marketing/industrias/<slug>`.

La skill escribe sus reglas de texto y la estructura de la página una sola vez, en su propio archivo, y apunta a este diseño y al canon del brain en vez de copiarlos.

## Partes

1. **La sección y la primera industria.** Rutas, índice, contenido, componentes, metadata, schema, sitemap, footer, tests, la skill, y `agroindustria-granos` como primera industria (el único vertical en `campo` y el pilar del plan de inbound). La primera industria se hace en este mismo trabajo, corriendo los pasos de la skill: `comercial/verticales/agroindustria-granos` ya existe y no se toca; `marketing/industrias/agroindustria-granos` no existe y se crea; el contenido va en español y en inglés en el mismo commit. Los textos y las páginas del brain los aprueba Mati en la conversación, como en cualquier corrida de la skill. Los tests de estructura no esperan a ese contenido: corren sobre la lista real de industrias.
2. **Las otras cinco de los verticales existentes**, una por corrida de la skill: industria manufacturera, servicios profesionales, seguros, distribución mayorista, retail alimenticio. «Otro» no tiene página.
3. **Industrias nuevas**, a medida que se salen a buscar.

## Queda para quien construye

- Los componentes y el diseño visual dentro del sistema de innov.as, y cuánto del relato se reusa tal cual. Decisión tomada: la consola se reusa como está (`Consola` con el tipo `ConsolaCuenta`), y el contenido de la industria guarda su consola con ese mismo tipo.
- El slug en inglés de cada industria y el término exacto del H1, según la investigación.
- Cómo se resuelven las rutas dinámicas dentro de `lib/i18n.ts` y el proxy, siguiendo el patrón del blog.
