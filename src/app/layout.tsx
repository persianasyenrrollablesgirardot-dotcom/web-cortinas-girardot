import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import { SITE_URL, SITE_NAME, IMAGEN_SITIO } from '@/lib/catalogo'

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#business`,
  name: 'Fábrica de Cortinas Girardot',
  // El nombre con el que la empresa opera ante sus clientes y se presenta en sus videos.
  alternateName: 'Persianas y Enrollables Girardot',
  description:
    'Instalación profesional de persianas enrollables, Sheer Elegance, panel japonés, romanas, verticales y sistemas motorizados en Girardot y la región. Garantía por escrito.',
  url: SITE_URL,
  telephone: '+573202381865',
  contactPoint: [
    { '@type': 'ContactPoint', telephone: '+573202381865', contactType: 'customer service', availableLanguage: 'es' },
    { '@type': 'ContactPoint', telephone: '+573223663825', contactType: 'customer service', availableLanguage: 'es' },
  ],
  email: 'fabricadecortinasgirardot@gmail.com',
  image: `${SITE_URL}${IMAGEN_SITIO}`,
  logo: `${SITE_URL}${IMAGEN_SITIO}`,
  priceRange: '$$',
  currenciesAccepted: 'COP',
  paymentAccepted: 'Efectivo, Transferencia, Nequi, Daviplata',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Carrera 5 # 35-186, frente a Homecenter',
    addressLocality: 'Girardot',
    addressRegion: 'Cundinamarca',
    postalCode: '252431',
    addressCountry: 'CO',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 4.3031,
    longitude: -74.8021,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '08:00',
      closes: '18:00',
    },
  ],
  areaServed: [
    { '@type': 'City', name: 'Girardot' },
    { '@type': 'City', name: 'Melgar' },
    { '@type': 'City', name: 'Ricaurte' },
    { '@type': 'City', name: 'Flandes' },
    { '@type': 'City', name: 'Bogotá' },
  ],
  hasMap: 'https://maps.google.com/?q=Fábrica+de+Cortinas+Girardot',
  sameAs: [
    'https://www.google.com/maps/search/Fabrica+de+Cortinas+Girardot',
  ],
  serviceType: [
    'Persianas Enrollables',
    'Sheer Elegance',
    'Panel Japonés',
    'Persiana Romana',
    'Persiana Vertical',
    'Sistema Hanas',
    'Motorización de Persianas',
    'Pérgolas Palillería',
  ],
}

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

// La dirección oficial (canonical) no va aquí: la heredaban todas las páginas y a Google le
// decía que eran copias de la portada. Cada página declara la suya con `metaPagina`.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Cada página pone su nombre y aquí se le agrega el del sitio: «Enrollables | Fábrica de Cortinas Girardot».
  title: {
    default: 'Fábrica de Cortinas Girardot | Persianas e Instalación Profesional',
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Persianas enrollables, Sheer Elegance, verticales y sistemas motorizados. Instalación profesional en Girardot, Melgar, Ricaurte y Flandes. Garantía por escrito.',
  keywords:
    'cortinas girardot, persianas girardot, enrollables, sheer elegance, panel japonés, motorización, domotica, melgar, ricaurte, flandes',
  openGraph: {
    title: 'Fábrica de Cortinas Girardot',
    description: 'Instalación profesional de persianas y sistemas de control solar. Garantía por escrito.',
    url: SITE_URL,
    siteName: 'Fábrica de Cortinas Girardot',
    locale: 'es_CO',
    type: 'website',
    images: [{ url: IMAGEN_SITIO, width: 1920, height: 1080, alt: 'Fábrica de Cortinas Girardot' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fábrica de Cortinas Girardot',
    description: 'Persianas e instalación profesional en Girardot y la región.',
    images: [IMAGEN_SITIO],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=G-ZFHPY0VTRG`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-ZFHPY0VTRG');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
