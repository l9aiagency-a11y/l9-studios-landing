import dynamic from 'next/dynamic';
import './tokens.css';
import CCHero from './components/CCHero';

const CCVideoShowcase = dynamic(() => import('./components/CCVideoShowcase'));
const CCProblemSolution = dynamic(() => import('./components/CCProblemSolution'));
const CCHowItWorks = dynamic(() => import('./components/CCHowItWorks'));
const CCUseCases = dynamic(() => import('./components/CCUseCases'));
const CCFeaturesBento = dynamic(() => import('./components/CCFeaturesBento'));
const CCPricing = dynamic(() => import('./components/CCPricing'));
const CCFAQ = dynamic(() => import('./components/CCFAQ'));
const CCFinalCTA = dynamic(() => import('./components/CCFinalCTA'));
const SharedFooter = dynamic(() => import('@/components/SharedFooter'));

export default function AIContentPage() {
  return (
    <main
      id="main-content"
      className="ai-content-root"
      style={{ backgroundColor: 'var(--bg-primary)', minHeight: '100vh', color: 'var(--text-primary)' }}
    >
      <CCHero />
      <CCVideoShowcase />
      <CCProblemSolution />
      <CCHowItWorks />
      <CCUseCases />
      <CCFeaturesBento />
      <CCPricing />
      <CCFAQ />
      <CCFinalCTA />
      <SharedFooter />
    </main>
  );
}
