import { Nunito, Noto_Sans_Arabic } from 'next/font/google';
import './globals.css';
import { Toaster } from 'react-hot-toast';

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-nunito',
});

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-noto-arabic',
});

const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.sienna-leilysalon.com';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sienna Leily | Luxury Home Beauty & Spa Services UAE",
    template: "%s | Sienna Leily",
  },
  description:
    "Premium home beauty services in Dubai, Sharjah, Manila & Bangkok. Professional massage, facial, nails, hair, makeup & spa treatments at your doorstep. Book via WhatsApp.",
  keywords: [
    "home beauty service UAE",
    "spa at home Dubai",
    "mobile beauty salon",
    "home massage Dubai",
    "facial at home Sharjah",
    "bridal makeup UAE",
    "luxury beauty home service",
  ],
  authors: [{ name: "Sienna Leily" }],
  creator: "Sienna Leily",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  publisher: "Sienna Leily",
  formatDetection: { telephone: true, email: true },
  openGraph: {
    title: "Sienna Leily — Luxury Beauty Delivered to Your Door",
    description:
      "Book premium home beauty & spa services in UAE. Professional therapists, luxury products, 5-star experience at your home.",
    url: siteUrl,
    siteName: "Sienna Leily",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sienna Leily - Luxury Home Beauty Services",
      },
    ],
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sienna Leily | Luxury Home Beauty Services",
    description: "Premium spa & beauty treatments at your doorstep across UAE",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: { google: "your-google-verification-code" },
  alternates: {
    canonical: siteUrl,
  },
};

const jsonLdData = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: "Sienna Leily",
  alternateName: "Sienna Leily Spa & Beauty",
  description:
    "Premium home beauty and spa services in UAE - massage, facial, nails, hair, makeup",
  url: siteUrl,
  telephone: "+971502588047",
  email: "info@sienna-leilysalon.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Al Nahda 2 Building - Unit No. 406, Bait - Al Nahda Second",
    addressLocality: "Dubai",
    addressRegion: "Dubai",
    addressCountry: "AE",
  },
  geo: { "@type": "GeoCoordinates", latitude: 25.2048, longitude: 55.2708 },
  areaServed: [{ "@type": "City", name: "Dubai" }],
  serviceType: "Mobile Beauty Salon",
  priceRange: "AED 50 - AED 800",
  openingHours: "Mo-Su 08:00-22:00",
  sameAs: [
    "https://www.instagram.com/sienna_leily_homeservice_salon?igsh=MTRkczYwbnI5M2k1NQ==",
    "https://www.facebook.com/share/19LZpWjzK5/",
    "https://wa.me/971502588047",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Beauty Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Facial Treatments" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Massage Therapy" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Nail Services" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Hair Services" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Makeup Services" },
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${nunito.variable} ${notoSansArabic.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }} />
      </head>
      <body className="antialiased">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[9999] focus:top-4 focus:left-4 focus:px-4 focus:py-2 focus:bg-[#85456B] focus:text-white focus:rounded-lg focus:outline-none">
          Skip to main content
        </a>
        <div className="noise-overlay" aria-hidden="true" />
        <main id="main-content">
          {children}
        </main>
        <Toaster position="top-center" toastOptions={{ style: { background: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' } }} />
      </body>
    </html>
  );
}
