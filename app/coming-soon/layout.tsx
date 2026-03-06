import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profesionální weby pro firmy — od 24 990 Kč",
  description:
    "Moderní web na míru za 14 dní. PageSpeed 98+, SEO optimalizace, responzivní design. Žádné šablony.",
  keywords:
    "tvorba webových stránek, webdesign na míru, weby pro živnostníky, tvorba webu Praha, čistý kód, AI webdesign, moderní web, SEO optimalizace",
  openGraph: {
    title: "Profesionální weby pro firmy — od 24 990 Kč | L9 AI Studios",
    description:
      "Moderní web na míru za 14 dní. PageSpeed 98+, SEO optimalizace, responzivní design. Žádné šablony.",
    type: "website",
    locale: "cs_CZ",
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Profesionální weby pro firmy — od 24 990 Kč | L9 AI Studios',
    description: 'Moderní web na míru za 14 dní. PageSpeed 98+, SEO optimalizace, responzivní design.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'L9 AI Studios',
  description: 'Tvorba moderních webů poháněných AI pro živnostníky a firmy. Dodání do 14 dní.',
  url: 'https://l9studios.ai/coming-soon',
  email: 'info@l9studios.ai',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Praha',
    addressCountry: 'CZ',
  },
  priceRange: '24 900 – 49 900 Kč',
  openingHours: 'Mo-Fr 09:00-18:00',
  sameAs: [],
};

export default function WebdesignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
