import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MobileStickyCTA } from '@/components/MobileStickyCTA';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: 'Muskan Boutique — Randhawa Market, Shahbad | Punjabi Suits & Tailoring',
  description: 'Beautiful hand-picked fabrics, expert stitching, and on-trend designs in Randhawa Market, Shahbad. Traditional Punjabi suits, designer kurtis, bridal wear & custom tailoring. Call +91-9896923909',
  keywords: 'Muskan Boutique, Punjabi suits, tailoring, Randhawa Market, Shahbad, Haryana, bridal wear, designer kurtis, custom stitching',
  authors: [{ name: 'Muskan Boutique' }],
  viewport: 'width=device-width, initial-scale=1',
  openGraph: {
    title: 'Muskan Boutique — Traditional Punjabi Suits & Tailoring',
    description: 'Beautiful hand-picked fabrics, expert stitching, and on-trend designs in Randhawa Market, Shahbad.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Muskan Boutique",
              "description": "Traditional Punjabi suits, designer kurtis, bridal wear & custom tailoring",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Randhawa Market",
                "addressLocality": "Shahbad",
                "addressRegion": "Haryana",
                "addressCountry": "IN"
              },
              "telephone": "+91-9896923909",
              "openingHours": ["Mo-Sa 10:00-20:00"],
              "priceRange": "₹₹",
              "serviceArea": {
                "@type": "Place",
                "name": "Shahbad, Haryana"
              }
            })
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <MobileStickyCTA />
      </body>
    </html>
  );
}