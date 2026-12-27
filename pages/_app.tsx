import type { AppProps } from "next/app"
import "../app/globals.css"

/** Solo para pages/500.tsx: el sitio vive en app/. */
export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />
}
