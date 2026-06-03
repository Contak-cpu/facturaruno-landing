import type React from 'react'
import type { Metadata } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SITE } from '@/components/site/site-config'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })

const title = `${SITE.name} · Facturación electrónica AFIP/ARCA`

export const metadata: Metadata = {
  metadataBase: new URL(`https://${SITE.domain}`),
  title: {
    default: title,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: title,
  keywords: [
    'facturación electrónica',
    'AFIP',
    'ARCA',
    'CAE',
    'Tiendanube',
    'Shopify',
    'MercadoLibre',
    'facturación masiva',
    'monotributo',
    'responsable inscripto',
    'factura A B C',
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: SITE.name,
    title,
    description: SITE.description,
    url: `https://${SITE.domain}`,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`dark ${inter.variable} ${manrope.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
