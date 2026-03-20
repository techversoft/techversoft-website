import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL("https://techversoft.com"),

  title: {
    default: 'Techversoft Innovations | Web, Mobile App, AI & SEO Company in India',
    template: '%s | Techversoft Innovations',
  },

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

  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body className={inter.className}>{children}</body>
    </html>
  );
}