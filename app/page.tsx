import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Hero from '@/components/sections/Hero';
import SocialProof from '@/components/sections/SocialProof';
import SplashWrapper from '@/components/ui/SplashWrapper';

const Problem = dynamic(() => import('@/components/sections/Problem'));
const Solution = dynamic(() => import('@/components/sections/Solution'));
const HowItWorks = dynamic(() => import('@/components/sections/HowItWorks'));
const Features = dynamic(() => import('@/components/sections/Features'));
const LiveDemoChat = dynamic(() => import('@/components/sections/LiveDemoChat'));
const ROICalculator = dynamic(() => import('@/components/sections/ROICalculator'));
const DashboardShowcase = dynamic(() => import('@/components/sections/DashboardShowcase'));
const Pricing = dynamic(() => import('@/components/sections/Pricing'));
const TrustStrip = dynamic(() => import('@/components/sections/TrustStrip'));
const FAQ = dynamic(() => import('@/components/sections/FAQ'));
const BottomCTA = dynamic(() => import('@/components/sections/BottomCTA'));
const SharedFooter = dynamic(() => import('@/components/SharedFooter'));

export const metadata: Metadata = {
  title: 'AI Asistenti pro barbershopy a lokální firmy',
  description: 'Váš AI asistent odpovídá zákazníkům 24/7 na Instagramu, WhatsAppu, SMS i emailu. Setup za 24 hodin, od 4 290 Kč.',
  openGraph: {
    title: 'AI Asistenti pro barbershopy a lokální firmy | L9 AI Studios',
    description: 'Váš AI asistent odpovídá zákazníkům 24/7 na Instagramu, WhatsAppu, SMS i emailu. Setup za 24 hodin, od 4 290 Kč.',
  },
};

export default function Home() {
  return (
    <SplashWrapper>
      <main id="main-content" style={{ backgroundColor: '#050505', minHeight: '100vh' }}>
        <Hero />
        <SocialProof />
        <Problem />
        <Solution />
        <HowItWorks />
        <Features />
        <LiveDemoChat />
        <ROICalculator />
        <DashboardShowcase />
        <Pricing />
        <TrustStrip />
        <FAQ />
        <BottomCTA />
        <SharedFooter />
      </main>
    </SplashWrapper>
  );
}
