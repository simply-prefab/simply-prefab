import type { Metadata } from 'next'
import './globals.css'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { ServiceProvider } from '@/services/ServiceContext'
import { ExpertConsultationProvider } from '@/contexts/ExpertConsultationContext'
import { ClientWrapper } from './client-wrapper'
import { Analytics } from '@vercel/analytics/next'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.simplyprefab.com'),
  title: {
    default: 'Prefab & Steel Structure Homes in India | SimplyPrefab',
    template: '%s | SimplyPrefab',
  },
  description:
    'SimplyPrefab builds turnkey prefab and steel structure homes, terrace floors and commercial buildings across India. 100+ projects since 2012. Book now.',
  keywords: [
    'prefab homes India',
    'prefab house Bangalore',
    'prefab house Hyderabad',
    'steel structure house',
    'PEB construction',
    'terrace floor extension',
    'prefab penthouse',
    'modular homes India',
    'turnkey prefab construction',
    'SimplyPrefab',
  ],
  authors: [{ name: 'SimplyPrefab' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.simplyprefab.com',
    siteName: 'SimplyPrefab',
    title: 'Prefab & Steel Structure Homes in India | SimplyPrefab',
    description:
      'SimplyPrefab builds turnkey prefab and steel structure homes, terrace floors and commercial buildings across India. 100+ projects since 2012. Book now.',
    images: [{ url: '/images/hero/house.jpg', width: 1200, height: 630, alt: 'SimplyPrefab prefab home' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prefab & Steel Structure Homes in India | SimplyPrefab',
    description: 'Turnkey prefab and steel structure homes across India.',
    images: ['/images/hero/house.jpg'],
  },
  robots: { index: true, follow: true },
}


const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": "https://www.simplyprefab.com/#business",
  "name": "SimplyPrefab",
  "legalName": "Prefabulous Homez LLP",
  "url": "https://www.simplyprefab.com",
  "logo": "https://www.simplyprefab.com/images/logo.png",
  "image": "https://www.simplyprefab.com/images/hero/house.jpg",
  "description": "Turnkey prefab and steel structure construction for homes, terrace floors, penthouses and commercial buildings across India.",
  "email": "projects@simplyprefab.com",
  "telephone": "+91-63668-23426",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Apurupa Towers, 3rd Floor, Road No. 36, Jubilee Hills",
    "addressLocality": "Hyderabad",
    "addressRegion": "Telangana",
    "postalCode": "500034",
    "addressCountry": "IN"
  },
  "areaServed": {
    "@type": "Country",
    "name": "India"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    "opens": "10:00",
    "closes": "18:00"
  },
  "sameAs": [
    "https://www.linkedin.com/company/prefabulous-homez-llp/",
    "https://www.instagram.com/simplyprefab/",
    "https://www.youtube.com/@simplyprefab/",
    "https://x.com/simplyprefab"
  ]
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-IN">
      <head>
        <script
          id="aisensy-tracking"
          dangerouslySetInnerHTML={{
            __html: `window.AisensyConfig={baseUrl:'https://backend.aisensy.com'};!function(a,i,s,e){a.Aisensy=a.Aisensy||{q:[],init:function(){this.q.push(['init'].concat([].slice.call(arguments)))},track:function(){this.q.push(['track'].concat([].slice.call(arguments)))}};var d=i.createElement(s);d.async=1;d.src=e;var f=i.getElementsByTagName(s)[0];f.parentNode.insertBefore(d,f);}(window,document,'script','https://d1fviw7lxswn81.cloudfront.net/system/aisensy.min.js');Aisensy.init('SIG-HXOX6ZMGQ2');`,
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <LanguageProvider>
          <ServiceProvider>
            <ExpertConsultationProvider>
              <ClientWrapper>
                {children}
              </ClientWrapper>
            </ExpertConsultationProvider>
          </ServiceProvider>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
