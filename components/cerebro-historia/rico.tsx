import { Fragment, type ReactNode } from "react"

/** Texto de contenido a nodos: *palabra* pasa a <em> (color de acento) y cada salto de línea a <br>. */
export function Rico({ children }: { children: string }): ReactNode {
  return children.split("\n").map((linea, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {linea.split(/\*([^*]+)\*/).map((parte, j) => (j % 2 ? <em key={j}>{parte}</em> : <Fragment key={j}>{parte}</Fragment>))}
    </Fragment>
  ))
}
