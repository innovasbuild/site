---
name: industria-nueva
description: Suma una página de industria al sitio de INNOV.AS, de la investigación al PR. Úsala cuando pidan "sumá la industria X", "página de industria para X", "agregar una industria" o "nueva industria en el sitio".
---

# Industria nueva

Lleva un rubro desde el brain hasta un PR con su página en `/industrias/<es>` y `/en/industries/<en>`.

Fuentes que mandan, no se copian acá:
- Diseño: `docs/superpowers/specs/2026-12-09-paginas-industria-design.md` (estructura de la página, CTA, metadata, schema, reglas de texto, páginas del brain).
- Canon de texto: página del brain `marketing/mensajes-innovas`.
- Formato de verticales: `comercial/verticales/00-rules`.
- Reglas del repo (`AGENTS.md`): bilingüe, `es` y `en` en el mismo commit; español neutro con tuteo; inglés escrito como original, producto AI Central.

El brain se usa con las herramientas MCP del brain de INNOV.AS (`brain_search`, `brain_list`, `brain_read`, `brain_upsert`). Toda escritura en el brain se hace después de mostrar el texto a Mati y recibir su OK explícito.

## Pasos

1. **Brain primero.** `brain_search` y `brain_list` de `comercial/verticales` y `marketing/industrias`. Si el rubro ya existe, se parte de ahí. En el brain se usa el slug del vertical (por ejemplo `agroindustria-granos`); el slug del sitio puede ser más corto (`agroindustria`).
2. **Investigar el rubro** con búsqueda web: cómo gana plata, procesos y tareas clave por área, qué se repite, qué depende del criterio de alguien, regulación, y cómo lo busca la gente (términos y preguntas, en español y en inglés). Anotar las fuentes.
3. **Páginas del brain.** Escribir `comercial/verticales/<vertical>` (solo si no existe; si existe no se toca) y `marketing/industrias/<vertical>`. Mostrarlas y subirlas con `brain_upsert` **solo con el OK de Mati**.
4. **Contenido del sitio** en `content/industrias/es.ts` y `en.ts`, contra el spec y el canon. Tipo `PaginaIndustria` (`content/industrias/types.ts`).
5. **Verificar:** `npm test`, `npx tsc --noEmit`, `npm run build`, y abrir `/industrias/<es>` y `/en/industries/<en>` en el navegador.
6. **Mostrar los textos** en español, en orden legible, y ajustar hasta el **OK de Mati**.
7. **Rama y PR:** rama `feat/industria-<slug>`, commit `feat: página de industria <rubro>`, PR contra `main` con el link a la página del brain en la descripción. Nunca merge.
8. **Cerrar el brain:** con el PR mergeado, el link publicado en `marketing/industrias/<vertical>` (con OK).

## Qué se toca por industria

1. Brain: `comercial/verticales/<vertical>` (crear solo si no existe, formato de `comercial/verticales/00-rules`) y `marketing/industrias/<vertical>`.
2. `lib/i18n.ts`: sumar al final de `INDUSTRIAS` un `{ es, en }` con los slugs.
3. `content/industrias/es.ts` y `en.ts`: una entrada en `industrias.lista` con la misma `clave` (= slug es) y en el mismo orden que `INDUSTRIAS`. `blog` opcional: el vertical del blog de `lib/blog-schema.ts` (`VERTICALS`), si tiene hub.
4. `public/llms.txt` y `public/en/llms.txt`: un ítem en la sección "## Industrias" / "## Industries".

`tests/industrias.test.mjs` hace cumplir el canon: rangos de cantidad por sección, caracteres prohibidos (¿ solo al inicio de las preguntas del faq en español, que deben empezar con ¿ y terminar con ?), sin cifras fuera de la consola salvo USD 1.500 y Ola 0/1/2, rótulo de consola "Ejemplo ilustrativo · datos inventados", sin nombres de clientes. Si falla, se corrige el texto, no el test.

## Cuándo parar y esperar a Mati

- Antes de cada `brain_upsert` (páginas del brain y link final).
- Antes de abrir el PR: los textos en español aprobados.
- Nunca mergear el PR.
