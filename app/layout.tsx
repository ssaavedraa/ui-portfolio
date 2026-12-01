import { Metadata } from 'next'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/react'
import Script from 'next/script'

import '../styles/globals.css'

import { Header } from './ui/Header/Header'

const archivo = localFont({
  src: [
    { path: '../assets/fonts/archivo-latin.woff2', weight: '100 900', style: 'normal' },
  ],
  variable: '--font-archivo',
  display: 'swap',
})

const mono = localFont({
  src: [
    { path: '../assets/fonts/spline-sans-mono-latin.woff2', weight: '300 700', style: 'normal' },
  ],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://santiagosaavedra.com.co'),
  title: 'Santiago Saavedra — Backend / Infraestructura',
  description: 'Ingeniero de backend. Diseño sistemas y ordeno los que crecieron sin plan.',
  openGraph: {
    title: 'Santiago Saavedra — Backend / Infraestructura',
    description: 'Ingeniero de backend. Diseño sistemas y ordeno los que crecieron sin plan.',
    url: 'https://santiagosaavedra.com.co',
    siteName: 'Santiago Saavedra',
    locale: 'es_CO',
    type: 'website',
  },
}

export default function RootLayout ({
  children,
}: {
  children: React.ReactNode
}): JSX.Element {
  return (
    <html lang="es" className={`${archivo.variable} ${mono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" sizes="any" />
      </head>
      <Script async strategy='lazyOnload' src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}`} />
      <Script strategy='lazyOnload' id='google-analytics'>
        {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}', {
            page_path: window.location.pathname,
            });
        `}
      </Script>
      <body>
        <Header />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
