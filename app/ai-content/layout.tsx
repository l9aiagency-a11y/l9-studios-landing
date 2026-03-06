import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI tvorba video obsahu pro sociální sítě',
  description: 'Automatická tvorba Reels, Shorts a TikToků pro váš business. Brzy k dispozici.',
  openGraph: {
    title: 'AI tvorba video obsahu pro sociální sítě | L9 AI Studios',
    description: 'Automatická tvorba Reels, Shorts a TikToků pro váš business. Brzy k dispozici.',
    type: 'website',
    locale: 'cs_CZ',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI tvorba video obsahu pro sociální sítě | L9 AI Studios',
    description: 'Automatická tvorba Reels, Shorts a TikToků pro váš business.',
  },
};

export default function AIContentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
