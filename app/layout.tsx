import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL("https://techversoft.com"),
  title: 'Techversoft Innovations - Smart Digital Solutions for Modern Businesses',
  description: 'Transform your business with Techversoft Innovations. Expert services in web development, mobile apps, AI-driven systems, digital marketing, and SEO in India.',
  keywords: 'Techversoft Innovations, IT company India, web development, mobile app development, digital marketing, SEO services, AI solutions, Hyderabad IT company',
  openGraph: {
    title: 'Techversoft Innovations - Digital Transformation Experts',
    description: 'Leading provider of web development, mobile apps, AI solutions, and digital marketing services based in India.',
    images: [
      {
        url: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Techversoft Innovations - Digital Transformation Experts',
    description: 'Leading provider of web development, mobile apps, AI solutions, and digital marketing services based in India.',
    images: [
      {
        url: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
