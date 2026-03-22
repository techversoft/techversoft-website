import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

const COMPANY_PHONE = process.env.NEXT_PUBLIC_PHONE || '+91 83079-54134';
const COMPANY_EMAIL = process.env.NEXT_PUBLIC_EMAIL || 'info@techversoft.com';
const COMPANY_ADDRESS =
  process.env.NEXT_PUBLIC_ADDRESS || 'Ambala Cantt, Haryana, India, 133001';

const SOCIAL_LINKS = [
  process.env.NEXT_PUBLIC_LINKEDIN,
  process.env.NEXT_PUBLIC_TWITTER,
  process.env.NEXT_PUBLIC_FACEBOOK,
  process.env.NEXT_PUBLIC_INSTAGRAM,
].filter(Boolean);

// ✅ NEW (Next.js 16 way)
export const viewport = {
  themeColor: '#0f172a',
};

// ✅ SEO Optimized Metadata
export const metadata: Metadata = {
  metadataBase: new URL('https://techversoft.com'),

  title: {
    default:
      'Techversoft Innovations | Web, Mobile App, AI & SEO Company in India',
    template: '%s | Techversoft Innovations',
  },

  description:
    'Top IT company in India offering web development, mobile apps, AI solutions, SEO & digital marketing services. Based in Ambala, serving clients worldwide.',

  keywords: [
    // Brand
    'Techversoft Innovations',

    // Core Services
    'web development company India',
    'mobile app development company India',
    'AI development company India',
    'SEO services India',
    'digital marketing company India',

    // Local SEO (VERY IMPORTANT)
    'IT company in Ambala',
    'IT company in Haryana',
    'software company in Ambala Cantt',

    // Buyer intent
    'hire web developers India',
    'best SEO agency India',
    'custom software development India',
  ],

  authors: [{ name: 'Techversoft Innovations' }],
  creator: 'Techversoft Innovations',
  publisher: 'Techversoft Innovations',

  alternates: {
    canonical: 'https://techversoft.com',
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // ✅ GEO SEO (Helps rank in India locally)
  other: {
    'geo.region': 'IN-HR',
    'geo.placename': 'Ambala',
    'geo.position': '30.3782;76.7767',
    ICBM: '30.3782, 76.7767',
  },

  openGraph: {
    type: 'website',
    url: 'https://techversoft.com',
    siteName: 'Techversoft Innovations',
    title:
      'Techversoft Innovations | Web, App, AI & SEO Company in India',
    description:
      'Scale your business with web development, mobile apps, AI & digital marketing services.',
    locale: 'en_IN',
    images: [
      {
        url: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg',
        width: 1200,
        height: 630,
        alt: 'Techversoft IT Services',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Techversoft Innovations | IT Company India',
    description:
      'Web, mobile apps, AI & SEO services to grow your business.',
    images: [
      'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg',
    ],
  },

  category: 'technology',

  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },

  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* Performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* ✅ STRUCTURED DATA (UPGRADED) */}

        {/* Website */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Techversoft Innovations',
              url: 'https://techversoft.com',
              potentialAction: {
                '@type': 'SearchAction',
                target:
                  'https://techversoft.com/search?q={search_term_string}',
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />

        {/* Organization + LocalBusiness (🔥 BIG SEO BOOST) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Techversoft Innovations',
              image: 'https://techversoft.com/favicon.ico',
              url: 'https://techversoft.com',
              telephone: COMPANY_PHONE,
              email: COMPANY_EMAIL,
              address: {
                '@type': 'PostalAddress',
                streetAddress: COMPANY_ADDRESS,
                addressCountry: 'IN',
              },
              areaServed: 'India',
              sameAs: SOCIAL_LINKS.length
                ? SOCIAL_LINKS
                : ['https://www.linkedin.com/company/techversoft'],
            }),
          }}
        />

        {/* Breadcrumb */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: 'https://techversoft.com',
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Services',
                  item: 'https://techversoft.com/services',
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: 'Contact',
                  item: 'https://techversoft.com/contact',
                },
              ],
            }),
          }}
        />
      </head>

      <body suppressHydrationWarning className={inter.className}>
        {children}
      </body>
    </html>
  );
}
