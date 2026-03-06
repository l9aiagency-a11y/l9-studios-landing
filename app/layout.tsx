import type { Metadata } from "next";
import { Inter, Montserrat, JetBrains_Mono, Outfit } from 'next/font/google';
import "./globals.css";
import ScrollToTop from "@/components/ui/ScrollToTop";
import { Providers } from "@/components/providers";
import Navbar from "@/components/sections/Navbar";

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-montserrat',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://l9studios.ai'),
  title: {
    default: 'L9 AI Studios — AI asistenti pro váš business',
    template: '%s | L9 AI Studios',
  },
  description: 'Automatizujte komunikaci se zákazníky pomocí AI asistentů. Instagram, WhatsApp, SMS, Gmail — vše na jednom místě.',
  keywords: ['AI asistent', 'chatbot', 'barbershop', 'automatizace', 'Instagram DM', 'rezervační systém'],
  authors: [{ name: 'L9 AI Studios' }],
  creator: 'L9 AI Studios',
  openGraph: {
    type: 'website',
    locale: 'cs_CZ',
    url: 'https://l9studios.ai',
    siteName: 'L9 AI Studios',
    title: 'L9 AI Studios — AI asistenti pro váš business',
    description: 'Automatizujte komunikaci se zákazníky pomocí AI asistentů.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'L9 AI Studios — AI asistenti pro váš business',
    description: 'Automatizujte komunikaci se zákazníky pomocí AI asistentů.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs" className={`dark ${inter.variable} ${montserrat.variable} ${jetbrainsMono.variable} ${outfit.variable}`}>
      <body style={{ backgroundColor: '#050505', color: '#FFFFFF', fontFamily: "var(--font-inter), 'Inter', sans-serif" }}>
        <Providers>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only"
            style={{
              position: 'absolute', top: '8px', left: '8px', zIndex: 100,
              padding: '8px 16px', borderRadius: '8px',
              backgroundColor: '#0077FF', color: '#FFFFFF',
              fontFamily: "'Inter', sans-serif", fontSize: '14px', fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Přeskočit na obsah
          </a>
          <Navbar />
          <ScrollToTop />
          {children}
        </Providers>
      </body>
    </html>
  );
}
