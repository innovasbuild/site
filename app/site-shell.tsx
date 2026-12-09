import Script from "next/script"
import "./globals.css"
import { cn } from "@/lib/utils"
import { display, sans, mono } from "./fonts"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import { LocaleProvider } from "@/components/locale-provider"
import { organizationSchema } from "@/lib/schema"
import type { Locale } from "@/lib/i18n"
import { REGISTRO_SEGUIMIENTO } from "@/lib/informe-flujo"
import { Seguimiento } from "@/components/seguimiento"

/**
 * Documento completo del sitio (html, scripts, barra, pie). Lo usan el layout de [lang] y la página 404 global.
 * Los trackers (GA4, HubSpot, Clarity, Apollo) no corren en la espera del informe: el layout se prerenderiza sin conocer
 * la ruta, así que cada script se registra en window.__seguimiento (REGISTRO_SEGUIMIENTO) y corre si la ruta lo
 * permite. Si se entra por la espera y se sale con next/link, <Seguimiento /> los carga en la nueva ruta.
 */
export function SiteShell({
  locale,
  children,
}: Readonly<{
  locale: Locale
  children: React.ReactNode
}>) {
  return (
    <html lang={locale} className={cn(display.variable, sans.variable, mono.variable)}>
      <head>
        <Script id="ga-init" strategy="beforeInteractive">
          {`${REGISTRO_SEGUIMIENTO}
          window.__seguimiento.registrar('ga', function () {
          var ga = document.createElement('script');
          ga.async = true;
          ga.src = 'https://www.googletagmanager.com/gtag/js?id=G-K7MEG32VYH';
          document.head.appendChild(ga);
          window.dataLayer = window.dataLayer || [];
          window.gtag = function gtag(){dataLayer.push(arguments);};
          gtag('js', new Date());
          gtag('config', 'G-K7MEG32VYH');
          });`}
        </Script>
      </head>
      <body className="min-h-screen bg-paper text-ink font-sans antialiased selection:bg-teal/20">
        <LocaleProvider locale={locale}>
          <JsonLd data={organizationSchema(locale)} />
          <Navbar />
          {children}
          <Footer locale={locale} />
        </LocaleProvider>
        <Seguimiento />
        <Script id="hs-script" strategy="afterInteractive">
          {`window.__seguimiento.registrar('hs', function () {
          var hs = document.createElement('script');
          hs.async = true;
          hs.src = '//js.hs-scripts.com/${process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID}.js';
          document.body.appendChild(hs);
          });`}
        </Script>
        {process.env.NODE_ENV === "production" && (
          <Script id="clarity-script" strategy="afterInteractive">
            {`window.__seguimiento.registrar('clarity', function () { (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "zpilmgk111"); });`}
          </Script>
        )}
        <Script id="apollo-script" strategy="afterInteractive">
          {`function initApollo(){var n=Math.random().toString(36).substring(7),o=document.createElement("script");
          o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n,o.async=!0,o.defer=!0,
          o.onload=function(){window.trackingFunctions.onLoad({appId:"6aa41e70ba2fad001c6cbf36"})},
          document.head.appendChild(o)}window.__seguimiento.registrar('apollo', initApollo);`}
        </Script>
      </body>
    </html>
  )
}
