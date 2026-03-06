'use client';

import { motion } from 'framer-motion';
import FadeUp from '@/components/ui/FadeUp';
import { GlassButton } from '@/components/ui/glass-button';
import { useLanguage } from '@/lib/i18n';

export default function EarlyAccess() {
  const { t } = useLanguage();

  return (
    <section
      id="early-access"
      style={{
        padding: '96px 24px',
        backgroundColor: '#0A0A0A',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
      }}
    >
      {/* Background */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '800px',
            height: '600px',
            background: 'radial-gradient(ellipse, rgba(0,119,255,0.14) 0%, transparent 70%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '300px',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(0,119,255,0.4), transparent)',
          }}
        />
      </div>

      <div style={{ maxWidth: '640px', margin: '0 auto', position: 'relative' }}>
        <FadeUp>
          <p className="section-label" style={{ justifyContent: 'center', marginBottom: '24px' }}>{t('earlyAccess.label')}</p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: 'clamp(28px, 5vw, 52px)',
              lineHeight: 1.1,
              letterSpacing: '-2px',
              color: '#FFFFFF',
              marginBottom: '20px',
            }}
          >
            {t('earlyAccess.heading')}
          </h2>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '16px',
              color: '#A0A0A0',
              lineHeight: 1.7,
              marginBottom: '40px',
              maxWidth: '500px',
              margin: '0 auto 40px',
            }}
          >
            {t('earlyAccess.desc')}
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <a href="mailto:l9aiagency@gmail.com?subject=Early Access — Get My AI Assistant" style={{ textDecoration: 'none' }}>
              <GlassButton size="lg">{t('earlyAccess.cta')}</GlassButton>
            </a>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '11px',
                letterSpacing: '1px',
                color: '#6B6B6B',
                textTransform: 'uppercase',
              }}
            >
              {t('earlyAccess.note')}
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
