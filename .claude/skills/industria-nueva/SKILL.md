---
name: industria-nueva
description: Suma una página de industria al sitio de INNOV.AS, de la investigación al PR. Úsala cuando pidan "sumá la industria X", "página de industria para X", "agregar una industria" o "nueva industria en el sitio".
---

# Industria nueva

Lleva un rubro desde el brain hasta un PR con su página en `/industrias/<es>` y `/en/industries/<en>`, y su ficha para el diagnóstico (`/informe`).

Fuentes que mandan, no se copian acá:
- Diseño: `docs/superpowers/specs/2026-12-09-paginas-industria-design.md` (estructura de la página, CTA, metadata, schema, reglas de texto, páginas del brain).
- Canon de texto: página del brain `marketing/mensajes-innovas`.
- Formato de verticales: `comercial/verticales/00-rules`.
- Formato de la ficha del diagnóstico: `lib/opportunity-reports/sheets/format.ts` del repo de la plataforma (`agents`), y sus reglas en `docs/dominios/informe-oportunidades.md`, sección 3. Las fichas que ya están en `marketing/diagnosticos` sirven de ejemplo.
- Reglas del repo (`AGENTS.md`): bilingüe, `es` y `en` en el mismo commit; español neutro con tuteo; inglés escrito como original, producto AI Central.

El brain se usa con las herramientas MCP del brain de INNOV.AS (`brain_search`, `brain_list`, `brain_read`, `brain_upsert`). Toda escritura en el brain se hace después de mostrar el texto a Mati y recibir su OK explícito.

## Pasos

1. **Brain primero.** `brain_search` y `brain_list` de `comercial/verticales`, `marketing/industrias` y `marketing/diagnosticos`. Si el rubro ya existe, se parte de ahí. En el brain se usa el slug del vertical (por ejemplo `agroindustria-granos`); el slug del sitio puede ser más corto (`agroindustria`).
2. **Investigar el rubro** con búsqueda web: cómo gana plata, procesos y tareas clave por área, qué se repite, qué depende del criterio de alguien, regulación, y cómo lo busca la gente (términos y preguntas, en español y en inglés). Anotar las fuentes.
3. **Páginas del brain.** Escribir `comercial/verticales/<vertical>` (solo si no existe; si existe no se toca) y `marketing/industrias/<vertical>`. Mostrarlas y subirlas con `brain_upsert` **solo con el OK de Mati**.
4. **Ficha del diagnóstico.** Escribir `marketing/diagnosticos/<vertical>` (ver "La ficha del diagnóstico"). Mostrarla y subirla con `brain_upsert` **solo con el OK de Mati**. Con el OK, copiar los textos a `content/quiz/es.ts` y `en.ts`.
5. **Contenido del sitio** en `content/industrias/es.ts` y `en.ts`, contra el spec y el canon. Tipo `PaginaIndustria` (`content/industrias/types.ts`). Si la ficha tiene datos con `grafico`, se suma el campo opcional `datos` (ver "Datos con gráfico").
6. **Verificar:** `pnpm test`, `pnpm build`, y abrir en el navegador `/industrias/<es>` y `/en/industries/<en>`. El botón del diagnóstico tiene que abrir el quiz en la pregunta 2, y la pregunta 8 tiene que mostrar las tareas de la ficha.
7. **Mostrar los textos** en español, en orden legible, y ajustar hasta el **OK de Mati**.
8. **Rama y PR:** rama `feat/industria-<slug>`, commit `feat: página de industria <rubro>`, PR contra `main` con el link a la página del brain en la descripción. Nunca merge.
9. **Cerrar el brain:** con el PR mergeado, el link publicado en `marketing/industrias/<vertical>` (con OK).

## Qué se toca por industria

1. Brain: `comercial/verticales/<vertical>` (crear solo si no existe, formato de `comercial/verticales/00-rules`), `marketing/industrias/<vertical>` y `marketing/diagnosticos/<vertical>`.
2. `lib/i18n.ts`: sumar al final de `INDUSTRIAS` un `{ es, en }` con los slugs.
3. `content/industrias/es.ts` y `en.ts`: una entrada en `industrias.lista` con la misma `clave` (= slug es) y en el mismo orden que `INDUSTRIAS`. `blog` opcional: el vertical del blog de `lib/blog-schema.ts` (`VERTICALS`), si tiene hub.
4. `lib/enlace-quiz.ts`: el rubro del quiz de la industria en `RUBRO_DE_INDUSTRIA`. Sin él no compila.
5. `content/quiz/es.ts` y `en.ts`: la ficha en `fichas`, con la clave del rubro.
6. `public/llms.txt` y `public/en/llms.txt`: un ítem en la sección "## Industrias" / "## Industries".

`tests/industrias.test.mjs` hace cumplir el canon: rangos de cantidad por sección, caracteres prohibidos (¿ solo al inicio de las preguntas del faq en español, que deben empezar con ¿ y terminar con ?), sin cifras fuera de la consola y de `datos` (ver "Datos con gráfico") salvo Ola 0/1/2 (tampoco el precio del Radar: se cuenta el proceso, sin valores), rótulo de consola "Ejemplo ilustrativo · datos inventados", sin nombres de clientes. Si falla, se corrige el texto, no el test.

## La ficha del diagnóstico

Es lo que la plataforma usa para armar el plan de quien responde el diagnóstico en ese rubro. Sin ficha propia, el quiz y el plan usan la genérica (`generico`).

- La página es `marketing/diagnosticos/<vertical>`. Lleva la ficha en un bloque `yaml` con `ficha: 1`, y `vertical` igual a la última parte de la ruta. Todo texto visible va en `es` y `en`.
- Campos: `nombre`, `evidencia` (`hipotesis` hasta confirmarla con empresas del rubro), `investigada` (fecha), `linea`, 2 a 4 datos de `adopcion` (con fuente, link https, año, región y, si tiene cifra, `grafico`), 2 o 3 `frenos`, 4 a 6 `oportunidades` y 3 acciones para la `semana`. Lo que lleva cada oportunidad está en `format.ts`.
- `generica` es el id equivalente de la ficha genérica. Si una oportunidad usa un id de la genérica, `generica` es ese mismo id. `siguen` son otras dos oportunidades de la misma ficha.
- Abrir cada fuente y controlar el dato, quién lo publica y el año. Sin guion largo, emojis ni nombres de clientes.
- El brain no valida la ficha al guardarla, y una ficha inválida no se usa. Antes de mostrarla, controlarla con `parseSheet` y `checkSheet` de `format.ts`, pasándole los ids de la genérica.

Al sitio se copian sin cambios, en cada idioma:

| Ficha | `content/quiz/{es,en}.ts`, en `fichas["<rubro>"]` |
| --- | --- |
| `linea` | `linea` |
| `oportunidades[].id` | `oportunidades[].id` |
| `oportunidades[].tarea` | `oportunidades[].tarea` |
| `oportunidades[].beneficio` | `oportunidades[].resumen` |

La ficha tiene que estar en el brain antes de publicar el sitio: la plataforma rechaza una tarea que no conoce. Por lo mismo, un id que el sitio muestra no se borra ni se renombra.

Si el rubro no está en `RUBROS` (`lib/quiz.ts`), hay que sumarlo también a `VERTICALS` en `lib/opportunity-reports/quiz.ts` de la plataforma, y eso se publica primero. Parar y avisarle a Mati.

## Datos con gráfico

Cada ítem de `adopcion` puede llevar un campo opcional `grafico`. El párrafo `texto` queda igual y se muestra debajo del dibujo, con la fuente.

```yaml
grafico:
  tipo: barras
  titulo: { es: ..., en: ... }
  items:
    - etiqueta: { es: ..., en: ... }
      valor: 76
# cambio:     titulo, antes: { anio, valor }, ahora: { anio, valor }
# proporcion: titulo, figura, cuenta, de
```

| Tipo | Cuándo |
| --- | --- |
| `barras` | Comparar de 2 a 5 porcentajes de una misma encuesta, de mayor a menor o en su orden natural. Nunca cifras de encuestas distintas |
| `cambio` | Un porcentaje antes y ahora |
| `proporcion` | "Seis de cada diez": de 3 a 10 figuras (`persona`, `edificio`, `escudo`, `fabrica`, `hospital`, `camion` o `casco`); `cuenta` es mayor que cero y no supera a `de`. Se redondea a la décima más cercana (58% es 6 de 10) y el `texto` da la cifra exacta cuando la fuente la tiene |

- **Cada industria lleva dibujos propios:** ninguna página queda solo con barras lisas. Un gráfico de `barras` suma `dibujo`: `pallets`, `camiones`, `cajas`, `contenedores`, `torres`, `silos`, `espigas` o `bolsas` llenan un objeto por ítem; `carga` (un camión) y `muro` reparten cien piezas entre hasta cuatro ítems que, redondeados, suman 100. Si el rubro no tiene un dibujo que le quede bien, se agrega uno en `components/datos/dibujos.tsx`, en `DIBUJOS` (`lib/grafico.ts`) y en `lib/account-pages/plan-chart.ts` de la plataforma, y se le muestra a Mati antes.
- `valor` va de 0 a 100, con un decimal como máximo. Los de `barras` y `cambio` tienen que estar también en el `texto`, en los dos idiomas.
- El título dice qué muestra el dato, sin afirmar causas. El dibujo no puede sugerir algo que la encuesta no dice.
- Si el porcentaje es sobre una parte de los encuestados, el título lo dice. Si es una muestra, el título dice "encuestados".
- `fuente` en inglés traduce las palabras que unen y conserva el título del informe.
- Sin cifra, el dato queda solo como texto, sin `grafico`.
- **Una ficha con `grafico` no se carga en el brain hasta que la plataforma lo acepte en producción:** antes de eso la ficha deja de valer y el plan sale con la genérica; si la que falla es la genérica, no sale ningún plan. Parar y avisarle a Mati.

**En la página.** `datos` (en `content/industrias/{es,en}.ts`) es una copia de la ficha: los ítems de `adopcion` que tienen `grafico`, de 2 a 4, con `texto`, `fuente`, `url`, `anio`, `region` y `grafico` en el idioma del archivo (`fuente` en inglés se traduce como dice arriba). Es opcional; sin datos la sección no aparece. Es el único lugar fuera de la consola donde van cifras, siempre con fuente, link https, año y región.

## Cuándo parar y esperar a Mati

- Antes de cada `brain_upsert` (páginas del brain, ficha del diagnóstico y link final).
- Antes de abrir el PR: los textos en español aprobados.
- Nunca mergear el PR.
