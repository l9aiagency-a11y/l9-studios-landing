'use client';

import FadeUp from '@/components/ui/FadeUp';
import { GlassButton } from '@/components/ui/glass-button';
import { useLanguage } from '@/lib/i18n';

export default function BottomCTA() {
  const { t } = useLanguage();

  return (
    <section
      className="relative overflow-hidden px-6"
      style={{ backgroundColor: '#050505', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '96px', paddingBottom: '96px' }}
    >
      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(0,119,255,0.18) 0%, transparent 65%)' }}
      />

      <div className="relative w-full max-w-[640px]" style={{ textAlign: 'center' }}>
        <FadeUp>
          <h2
            className="font-bold text-white"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(28px, 5vw, 52px)',
              letterSpacing: '-1.5px',
              lineHeight: 1.15,
              marginBottom: '24px',
            }}
          >
            {t('bottomCta.heading1')}{' '}
            <span style={{
              background: 'linear-gradient(135deg, #0077FF, #4DA6FF)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              display: 'inline-block',
            }}>
              {t('bottomCta.headingGradient')}
            </span>
          </h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(15px, 2vw, 18px)',
              lineHeight: 1.6,
              color: 'rgba(255,255,255,0.5)',
              marginBottom: '40px',
            }}
          >
            {t('bottomCta.desc')}
          </p>
        </FadeUp>

        <FadeUp delay={0.2}>
          <a href="#pricing" style={{ textDecoration: 'none' }}>
            <GlassButton size="lg" variant="primary">{t('bottomCta.cta')}</GlassButton>
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
