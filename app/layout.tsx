import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
const COMPANY_PHONE = process.env.NEXT_PUBLIC_PHONE || '+91 83079-54134';
const COMPANY_EMAIL = process.env.NEXT_PUBLIC_EMAIL || 'info@techversoft.com';
const COMPANY_ADDRESS = process.env.NEXT_PUBLIC_ADDRESS || 'Ambala Cantt, Haryana, India, 133001';
const SOCIAL_LINKS = [
  process.env.NEXT_PUBLIC_LINKEDIN,
  process.env.NEXT_PUBLIC_TWITTER,
  process.env.NEXT_PUBLIC_FACEBOOK,
  process.env.NEXT_PUBLIC_INSTAGRAM,
].filter(Boolean);

export const metadata: Metadata = {
  metadataBase: new URL("https://techversoft.com"),

  title: {
    default: 'Techversoft Innovations | Web, Mobile App, AI & SEO Company in India',
    template: '%s | Techversoft Innovations',
  },
  applicationName: "Techversoft Innovations", 

  description:
    'Techversoft Innovations is a leading IT company in India offering web development, mobile app development, AI solutions, digital marketing, and SEO services to grow your business online.',

  keywords: [
    'Techversoft Innovations',
    'IT company India',
    'web development company India',
    'mobile app development India',
    'AI development services',
    'digital marketing agency India',
    'SEO company India',
    'Hyderabad IT company',
    'software development company India',
    'best IT services India'
  ],

  authors: [{ name: 'Techversoft Innovations', url: 'https://techversoft.com' }],
  creator: 'Techversoft Innovations',
  publisher: 'Techversoft Innovations',

  alternates: {
    canonical: 'https://techversoft.com',
    languages: {
      'en-IN': 'https://techversoft.com',
    },
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  openGraph: {
    type: 'website',
    url: 'https://techversoft.com',
    siteName: 'Techversoft Innovations',
    title: 'Techversoft Innovations | Digital Transformation & IT Services in India',
    description:
      'Grow your business with expert web development, mobile apps, AI systems, SEO, and digital marketing services by Techversoft Innovations.',
    locale: 'en_IN',
    images: [
      {
        url: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg',
        width: 1200,
        height: 630,
        alt: 'Techversoft Innovations Digital Services',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Techversoft Innovations | IT & Digital Solutions Company',
    description:
      'Professional web development, AI, mobile apps, SEO, and digital marketing services in India.',
    creator: '@techversoft', // change if you have real handle
    images: [
      'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg',
    ],
  },

  category: 'technology',

  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },

  themeColor: '#0f172a',
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#0f172a" />
        {/* Google Site Name Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Techversoft Innovations",
              "url": "https://techversoft.com"
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Techversoft Innovations",
              "url": "https://techversoft.com",
              "logo": "https://techversoft.com/favicon.ico",
              "sameAs": SOCIAL_LINKS.length ? SOCIAL_LINKS : [
                "https://www.linkedin.com/company/techversoft"
              ],
              "contactPoint": [
                {
                  "@type": "ContactPoint",
                  "telephone": COMPANY_PHONE,
                  "contactType": "customer service",
                  "areaServed": "IN",
                  "availableLanguage": ["en", "hi"],
                  "email": COMPANY_EMAIL
                }
              ],
              "address": {
                "@type": "PostalAddress",
                "streetAddress": COMPANY_ADDRESS,
                "addressCountry": "IN"
              }
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://techversoft.com"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Services",
                  "item": "https://techversoft.com/services"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": "Contact",
                  "item": "https://techversoft.com/contact"
                }
              ]
            }),
          }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
