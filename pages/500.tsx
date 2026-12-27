import type { PageConfig } from "next"
import Head from "next/head"
import { PaginaError, tituloError } from "@/components/pagina-error"
import { locales } from "@/lib/i18n"

/**
 * Lo que recibe el visitante, con estado 500, cuando el servidor no puede armar una página: por ejemplo, la primera
 * visita a un plan con la plataforma caída. Está en pages/ porque con solo app/global-error.tsx `next start` (16.3.8)
 * responde "Internal Server Error" en texto plano: busca la página 500 también en pages y, si no la encuentra, se rinde.
 *
 * Es un HTML fijo, armado en el build sin conocer la ruta. Por eso sale en los dos idiomas y este script deja el de la
 * dirección. Va sin el JavaScript de Next: al hidratar, el router de pages volvería a pedir la dirección que falló.
 */
export const config: PageConfig = { unstable_runtimeJS: false }

const SCRIPT = `(function () {
  var en = /^\\/en(\\/|$)/.test(location.pathname);
  document.documentElement.lang = en ? 'en' : 'es';
  document.title = en ? ${JSON.stringify(tituloError(["en"]))} : ${JSON.stringify(tituloError(["es"]))};
  document.querySelector(en ? 'section[lang=es]' : 'section[lang=en]').remove();
  document.querySelector('form').onsubmit = function () { location.reload(); return false; };
})();`

export default function Error500() {
  return (
    <>
      <Head>
        <title>{tituloError(locales)}</title>
        {/* La dirección puede llevar la empresa y el código: a la página siguiente viaja solo el origen. */}
        <meta name="referrer" content="strict-origin" />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <PaginaError idiomas={locales} />
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  )
}
