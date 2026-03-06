import dynamic from 'next/dynamic';
import { LanguageProvider } from './i18n/LanguageContext';
import WDHeader from './components/WDHeader';
import WDHero from './components/WDHero';

const WDTrust = dynamic(() => import('./components/WDTrust'));
const WDProblem = dynamic(() => import('./components/WDProblem'));
const WDAISolution = dynamic(() => import('./components/WDAISolution'));
const WDProcess = dynamic(() => import('./components/WDProcess'));
const WDAudit = dynamic(() => import('./components/WDAudit'));
const WDPricing = dynamic(() => import('./components/WDPricing'));
const WDFAQ = dynamic(() => import('./components/WDFAQ'));
const WDFinalCTA = dynamic(() => import('./components/WDFinalCTA'));
const SharedFooter = dynamic(() => import('@/components/SharedFooter'));

export default function WebdesignPage() {
  return (
    <LanguageProvider>
    <main id="main-content" style={{ backgroundColor: '#FFFFFF', minHeight: '100vh', overflowX: 'clip' }}>
      <WDHeader />

      <WDHero />

      <WDTrust />

      <WDProblem />

      <WDAISolution />

      <WDProcess />

      <WDAudit />

      {/* Divider: Audit → Pricing */}
      <div aria-hidden style={{ width: '100%', maxWidth: '200px', height: '1px', margin: '0 auto', background: 'linear-gradient(90deg, transparent, rgba(255,107,0,0.2), transparent)' }} />

      <WDPricing />

      {/* Divider: Pricing → FAQ */}
      <div aria-hidden style={{ width: '100%', maxWidth: '200px', height: '1px', margin: '0 auto', background: 'linear-gradient(90deg, transparent, rgba(255,107,0,0.2), transparent)' }} />

      <WDFAQ />

      <WDFinalCTA />

      <SharedFooter />
    </main>
    </LanguageProvider>
  );
}
