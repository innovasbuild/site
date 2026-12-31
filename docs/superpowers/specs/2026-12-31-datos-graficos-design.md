# Datos de industria en gráficos: plan y páginas de industria

Fecha: 2026-12-31. Aprobado por: Mati, 2026-12-31.

## Para qué

Hoy las estadísticas de cada industria se leen como párrafos, y solo en el plan que recibe quien completa el diagnóstico. Mati pidió mostrarlas "de manera gráfica, visual y creativa", porque así se entienden mejor, y decidió que se vean en el plan y en las páginas de industria.

## Objetivos

- Un dato se entiende de un vistazo, sin leer el párrafo.
- El mismo dato se ve igual en el plan y en la página de su industria.
- Sumar gráficos a una industria nueva es completar datos, sin programar.
- Cada gráfico muestra su fuente con link, el año y la región.

## Fuera de alcance

- Gráficos con datos de la propia empresa.
- Editor de gráficos, librerías de gráficos y animaciones.
- Gráficos en las fichas que la plataforma investiga sola: nadie revisó sus cifras.
- Buscar datos para agroindustria. Es trabajo de contenido y va aparte.

## Lo que haría que falle aunque funcione

- Un dibujo que sugiera algo que la encuesta no dice.
- Comparar en un mismo gráfico cifras de encuestas distintas.
- Que el plan salga con la ficha genérica por publicar las partes en otro orden.

## Enfoques considerados

- **A. Pocos tipos de gráfico, elegidos en la ficha (elegido).** Sirve para todas las industrias. Obliga a tocar la plataforma, el sitio y las fichas.
- **B. Una ilustración a mano por industria.** Más vistosa, pero hay que rehacerla con cada rubro y cada dato nuevo. En el plan no funciona, porque se arma solo.
- **C. Sacar los números del párrafo automáticamente.** No toca las fichas, pero puede dibujar un número equivocado. Descartado.

Mati vio la muestra del enfoque A con los datos de seguros y eligió dónde se muestra. El detalle de abajo es propuesta de Claude.

## Los tres gráficos

| Tipo | Para qué | Ejemplo de seguros |
| --- | --- | --- |
| `barras` | Comparar de 2 a 5 porcentajes de una misma encuesta | Áreas donde se usa IA |
| `cambio` | Un porcentaje antes y ahora | Siniestros: 13% en 2025, 44% en 2026 |
| `proporcion` | "Seis de cada diez", con figuras | Aseguradoras con agentes de IA |

- `barras`: horizontales, desde cero, de mayor a menor o en su orden natural (tamaño de empresa). La escala es siempre de 0 a 100.
- `cambio`: cien puntos. Los llenos llegan al valor anterior y los anillos, al actual: se distinguen por la forma, no solo por el color. Si el valor bajó, los llenos llegan al actual y los anillos, al anterior. La leyenda da los dos totales con su año. No dice "se sumaron", porque no sabemos si respondieron las mismas empresas. La muestra que vio Mati decía "Se sumó en 2026" y se corrige.
- `proporcion`: de 3 a 10 figuras, llenas o en contorno. La ficha elige la figura de una lista corta: `persona`, `edificio`, `escudo`, `fabrica`, `hospital`.
- El número siempre está escrito. El color nunca es la única pista. El verde claro de la muestra tenía un contraste de 2,69 contra el fondo y no se usa.

## El dato

Cada ítem de `adopcion` suma un campo opcional `grafico`. El párrafo `texto` queda igual y va debajo del gráfico, con la fuente: dice cuántos respondieron y sirve a quien no ve el dibujo.

```yaml
grafico:
  tipo: barras
  titulo: { es: ..., en: ... }
  items:
    - etiqueta: { es: Atención al cliente, en: Customer service }
      valor: 76
# cambio:     titulo, antes: { anio, valor }, ahora: { anio, valor }
# proporcion: titulo, figura, cuenta, de
```

- `valor` va de 0 a 100, con un decimal como máximo. Se muestra con coma en español y punto en inglés.
- `cuenta` es un entero mayor que cero y no supera a `de`.
- Los números de `barras` y `cambio` tienen que estar también en el `texto`, en los dos idiomas. Lo controla `checkSheet` en la plataforma y un test en el sitio. Como el brain no valida al guardar, la plataforma lo vuelve a mirar al armar cada plan: si un número no coincide, ese dato sale sin gráfico, solo con su texto.
- El título dice qué muestra el dato, sin afirmar causas. "La IA entró por la atención al cliente" pasa a ser "Atención al cliente es donde más se usa".

## Dónde se ve

**En el plan** (`components/plan/industria.tsx`). Los datos con gráfico van en tarjetas: la primera a todo el ancho si es de barras, el resto de a dos. Los que no tienen gráfico quedan como texto debajo. "Qué suele frenar" pasa abajo, a todo el ancho. Un plan ya enviado no tiene `grafico` y se ve como hoy.

**En la página de industria.** Una sección nueva, "Cómo se usa la IA en tu industria", entre el encabezado y los dolores, con las mismas tarjetas. Solo muestra datos con gráfico. Es opcional: sin datos, la página queda como hoy y la numeración de las secciones se corre sola.

En el teléfono, las tarjetas van en una columna y la etiqueta de cada barra queda arriba de ella.

Los datos de la página se copian de la ficha a `content/industrias/{es,en}.ts`, en un campo `datos`, igual que hoy se copian las tareas del quiz. La página sigue siendo estática y el texto se indexa.

## La regla de cifras

Las páginas de industria siguen sin cifras en los textos. Se permiten en un solo lugar más: `datos`, siempre con fuente, link `https`, año y región. El test lo exige, y la skill `industria-nueva` lo explica.

## Qué gráfico lleva cada ficha

| Ficha | Datos |
| --- | --- |
| Seguros | Barras por área (76, 47, 36, 26) · cambio en siniestros (13 a 44) · 6 de 10 con agentes |
| Industria manufacturera | Barras por área en Argentina (55,9, 38,6 y 28,3) · 1 de 3 invierte en IA · barras de Deloitte (62, 57, 49) |
| Salud | 6 de 10 hospitales de EE. UU. · 3 de 10 médicos de la región · el tercero queda como texto, porque no tiene cifra |
| Servicios profesionales | Cambio 22 a 40 · 7 de 10 estudios de Chile · barras de contadores (36 y 54) · barras de España (58,7 y 33,6) |
| Genérica | Barras por tamaño en la región (27,6, 12,8, 6,8) · 4 de 10 pymes · barras de España (29,1 y 48,9) |

En seguros se suma prospección (36%) al párrafo y en manufactura, administración (38,6%). Las dos cifras están controladas en su informe. Los otros párrafos no cambian. Los textos están en `2026-12-31-datos-graficos-textos.md`.

Llevan la sección nueva las páginas de seguros, manufactura y salud. Agroindustria no, porque no tiene ficha propia. Servicios profesionales no tiene página todavía.

## Orden de publicación

El sitio y la plataforma rechazan los campos que no conocen. Una ficha con `grafico` cargada antes de tiempo deja de valer y el plan sale con la genérica; si la que falla es la genérica, no sale ningún plan.

1. **Textos:** se escriben los títulos y etiquetas de las cinco fichas, en español e inglés, y Mati los aprueba. Va primero porque las páginas públicas los usan.
2. **Sitio:** acepta `grafico` en el plan, dibuja los gráficos y suma la sección en las tres páginas.
3. **Plataforma:** acepta `grafico` en la ficha, lo pasa al plan en el idioma que corresponde y rechaza borradores que lo traigan.
4. **Brain:** se actualizan las cinco fichas, primero seguros. Se arma un plan de prueba y después siguen las demás.

Cada paso espera a que el anterior esté en producción. La versión del contrato sigue en 2, porque el campo es opcional. Para volver atrás se quitan los gráficos de las fichas, después los de la plataforma y al final el dibujo del sitio. El sitio nunca deja de aceptar `grafico`: los planes ya enviados que lo traen dejarían de abrir.

La skill `industria-nueva` se actualiza en el paso 2, con la aclaración de que las fichas con gráfico esperan al paso 3.

## Cómo se comprueba

- Tests de los dos esquemas con los mismos casos válidos e inválidos, y un plan viejo sin `grafico`.
- Tests del canon: cifras permitidas en `datos` y prohibidas en el resto.
- Revisión en el navegador del plan y de las tres páginas, en español e inglés, en escritorio y teléfono.
- Las cinco fichas pasan `parseSheet` y `checkSheet` antes de cargarse.
- Terminado cuando un diagnóstico real de seguros en producción muestra los tres gráficos.

## A criterio de quien lo construye

El dibujo de las figuras, los tamaños y los nombres de los componentes, dentro del diseño del sitio. Todo se dibuja en el servidor con HTML y SVG, sin JavaScript ni dependencias nuevas.
