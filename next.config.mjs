// En una muestra de las cargas, gtag.js manda un diagnóstico a www.googletagmanager.com con la ruta completa de la página,
// que en una presentación o un plan lleva la empresa y el código. Esta CSP deja salir solo los eventos de GA4 (a
// www.google.com/g/collect los manda cuando google-analytics.com no responde). No lleva script-src a propósito: los
// scripts inline y gtag.js siguen como en el resto del sitio.
const GA4 = 'https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com'
const CSP_CUENTA = `connect-src 'self' ${GA4} https://www.google.com/g/collect; img-src 'self' data: blob: ${GA4}; frame-src 'self'`

// Públicas e internas, en los dos idiomas. Tienen que coincidir con REGLAS_SEGUIMIENTO (lo verifica tests/csp.test.mjs).
const RUTAS_CUENTA = [
  '/central-ia/presentacion',
  '/es/central-ia/presentacion',
  '/en/ai-central/overview',
  '/en/central-ia/presentacion',
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: { globalNotFound: true },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: '/en-paralelo', destination: '/servicios', permanent: true },
      { source: '/como-implementamos', destination: '/servicios', permanent: true },
      { source: '/soluciones', destination: '/proyectos', permanent: true },
    ]
  },
  async headers() {
    return [
      // Material comercial por cuenta: accesible por link, fuera de los buscadores.
      { source: '/cuentas/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      ...RUTAS_CUENTA.map((ruta) => ({
        source: `${ruta}/:slug+`,
        headers: [{ key: 'Content-Security-Policy', value: CSP_CUENTA }],
      })),
    ]
  },
  async rewrites() {
    return [
      // Las presentaciones estáticas viven en public/cuentas/<slug>/index.html;
      // Next no resuelve el index.html de un directorio sin barra final.
      {
        source: '/cuentas/:slug',
        destination: '/cuentas/:slug/index.html',
      },
    ]
  },
}

export default nextConfig
