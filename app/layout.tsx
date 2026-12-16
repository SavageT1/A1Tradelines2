import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import type { Metadata, Viewport } from 'next'
import { site } from '@/lib/site'
import { MobileCtaBar } from '@/components/mobile-cta-bar'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'A1 Tradelines | Buy Seasoned Authorized-User Tradelines',
    template: '%s | A1 Tradelines',
  },
  description: site.description,
  generator: 'A1 Tradelines',
  applicationName: site.name,
  keywords: site.keywords,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: 'A1 Tradelines | Buy Seasoned Authorized-User Tradelines',
    description: site.description,
    url: site.url,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'A1 Tradelines | Buy Seasoned Authorized-User Tradelines',
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f5ee',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': ['Organization', 'LocalBusiness'],
              name: site.name,
              description: site.description,
              url: site.url,
              logo: `${site.url}/logo.svg`,
              sameAs: ['https://www.facebook.com/A1Tradelines/'],
              telephone: site.phone,
              email: site.email,
              areaServed: 'US',
              address: {
                '@type': 'PostalAddress',
                addressLocality: site.city,
                addressRegion: site.state,
                addressCountry: 'US',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: site.phone,
                contactType: 'sales',
                areaServed: 'US',
                availableLanguage: 'English',
              },
            }),
          }}
        />
        {children}
        {/* Spacer matching the fixed mobile CTA bar height so the bar
            never covers page content; the bar itself is md:hidden. */}
        <div aria-hidden="true" className="h-[calc(4rem+env(safe-area-inset-bottom))] md:hidden" />
        <MobileCtaBar />
        {/* GoHighLevel AI chat widget (A1 Tradelines Assistant) */}
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="6b2269c4fee7c4fc7f763877"
          strategy="afterInteractive"
        />
        {process.env.NODE_ENV === 'production' && <Analytics />}
        {process.env.NODE_ENV === 'production' && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${site.gaId}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
