'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import FadeUp from '@/components/ui/FadeUp';
import { ShinyButton } from '@/components/ui/shiny-button';
import { useLanguage } from '@/lib/i18n';

type Currency = 'CZK' | 'EUR';

const PRICES = {
  basic: { CZK: { monthly: '690 Kč', setup: '4 290 Kč', period: '/měsíc' }, EUR: { monthly: '28 €', setup: '169 €', period: '/month' } },
  pro:   { CZK: { monthly: '690 Kč', setup: '5 790 Kč', period: '/měsíc' }, EUR: { monthly: '28 €', setup: '229 €', period: '/month' } },
};

function CheckIcon({ muted = false }: { muted?: boolean }) {
  return (
    <div style={{
      width: '18px', height: '18px', borderRadius: '50%', flexShrink: 0,
      backgroundColor: muted ? 'rgba(0,119,255,0.08)' : 'rgba(0,119,255,0.15)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
        <path d="M2 6l3 3 5-5"
          stroke={muted ? 'rgba(0,119,255,0.4)' : '#0077FF'}
          strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}

function CurrencyToggle({ value, onChange }: { value: Currency; onChange: (c: Currency) => void }) {
  return (
    <div role="radiogroup" aria-label="Měna" style={{
      position: 'relative', display: 'inline-flex', alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.04)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: '100px', padding: '4px',
    }}>
      <motion.div
        style={{
          position: 'absolute', top: '4px', bottom: '4px',
          width: 'calc(50% - 4px)',
          backgroundColor: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: '100px',
        }}
        animate={{ left: value === 'CZK' ? '4px' : 'calc(50%)' }}
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      />
      {(['CZK', 'EUR'] as Currency[]).map((c) => (
        <button
          key={c}
          role="radio"
          aria-checked={value === c}
          onClick={() => onChange(c)}
          style={{
            position: 'relative', zIndex: 1,
            padding: '6px 20px',
            fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 700,
            letterSpacing: '1.5px', textTransform: 'uppercase',
            color: value === c ? '#fff' : 'rgba(255,255,255,0.3)',
            background: 'none', border: 'none', cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => { if (value !== c) e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
          onMouseLeave={(e) => { if (value !== c) e.currentTarget.style.color = 'rgba(255,255,255,0.3)'; }}
        >
          {c}
        </button>
      ))}
    </div>
  );
}

export default function Pricing() {
  const { t } = useLanguage();
  const [currency, setCurrency] = useState<Currency>('CZK');

  const basic = PRICES.basic[currency];
  const pro   = PRICES.pro[currency];

  const basicFeatures = [
    t('pricing.basic_f1'), t('pricing.basic_f2'), t('pricing.basic_f3'),
    t('pricing.basic_f4'), t('pricing.basic_f5'),
  ];
  const proFeatures = [
    t('pricing.pro_f1'), t('pricing.pro_f2'), t('pricing.pro_f3'),
    t('pricing.pro_f4'), t('pricing.pro_f5'), t('pricing.pro_f6'),
  ];

  const heading = t('pricing.heading');
  const gradientWord = t('pricing.headingGradient');
  const parts = heading.split(gradientWord);

  return (
    <section id="pricing" style={{ padding: '80px 24px', backgroundColor: '#050505', position: 'relative', overflow: 'hidden' }}>
      {/* Bg glow */}
      <div style={{
        position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%, -50%)',
        width: '800px', height: '800px',
        background: 'radial-gradient(circle, rgba(0,119,255,0.14) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div className="section-heading" style={{ textAlign: 'center', marginBottom: '48px' }}>
          <FadeUp>
            <p className="section-label" style={{ justifyContent: 'center' }}>{t('pricing.label')}</p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 style={{
              fontFamily: "'Inter', sans-serif", fontWeight: 700,
              fontSize: 'clamp(28px, 4vw, 48px)', letterSpacing: '-1.5px',
              color: '#FFFFFF', marginBottom: '12px',
            }}>
              {parts[0]}
              <span style={{
                background: 'linear-gradient(135deg, #0077FF, #4DA6FF)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundClip: 'text', display: 'inline-block',
              }}>
                {gradientWord}
              </span>
              {parts[1]}
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', color: '#A0A0A0', marginBottom: '28px' }}>
              {t('pricing.sub')}
            </p>
          </FadeUp>
          <FadeUp delay={0.3}>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <CurrencyToggle value={currency} onChange={setCurrency} />
            </div>
          </FadeUp>
        </div>

        <div className="pricing-grid" style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px', alignItems: 'stretch',
        }}>

          {/* ── Basic ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -2, boxShadow: '0 12px 40px rgba(0,0,0,0.4)' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            viewport={{ once: true }}
            style={{
              backgroundColor: 'rgba(255,255,255,0.02)',
              backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '20px', padding: '32px',
              display: 'flex', flexDirection: 'column',
            }}
          >
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: '20px', fontWeight: 700, color: '#FFFFFF', marginBottom: '6px' }}>
                {t('pricing.basic_name')}
              </h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#6B6B6B' }}>
                {t('pricing.basic_desc')}
              </p>
            </div>

            <div style={{ marginBottom: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                <motion.span
                  key={basic.monthly}
                  initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: '36px', fontWeight: 800, letterSpacing: '-1.5px', color: '#FFFFFF' }}
                >
                  {basic.monthly}
                </motion.span>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#6B6B6B' }}>{basic.period}</span>
              </div>
              <motion.p
                key={basic.setup}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.18 }}
                style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#5a5a6a' }}
              >
                + {basic.setup} {t('pricing.oneTimeSetup')}
              </motion.p>
            </div>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px', flex: 1 }}>
              {basicFeatures.map((feature, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckIcon muted />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#8a8a9a' }}>{feature}</span>
                </li>
              ))}
            </ul>

            <a
              href="/checkout?plan=basic"
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)';
                e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)';
                e.currentTarget.style.color = 'rgba(255,255,255,0.5)';
              }}
              style={{
                display: 'block', width: '100%', padding: '14px 24px',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.1)',
                backgroundColor: 'rgba(255,255,255,0.04)',
                color: 'rgba(255,255,255,0.5)',
                fontFamily: "'Inter', sans-serif", fontSize: '14px', fontWeight: 600,
                textAlign: 'center', textDecoration: 'none', cursor: 'pointer',
                boxSizing: 'border-box',
                transition: 'all 0.2s ease',
              }}
            >
              {t('pricing.basic_cta')}
            </a>
          </motion.div>

          {/* ── Pro ── */}
          <motion.div
            className="pricing-pro-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, boxShadow: '0 0 60px rgba(0,119,255,0.25), 0 0 120px rgba(0,119,255,0.12), 0 20px 60px rgba(0,0,0,0.5)' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            viewport={{ once: true }}
            style={{
              background: 'radial-gradient(ellipse at 50% 0%, rgba(0,119,255,0.08), transparent 60%), rgba(0,119,255,0.04)',
              backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
              border: '2px solid rgba(0,119,255,0.6)',
              borderRadius: '20px', padding: '36px',
              position: 'relative', transform: 'scale(1.02)',
              boxShadow: '0 0 60px rgba(0,119,255,0.18), 0 0 120px rgba(0,119,255,0.08), 0 16px 60px rgba(0,0,0,0.4)',
              display: 'flex', flexDirection: 'column',
            }}
          >
            {/* Glow top border */}
            <div style={{
              position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
              width: '60%', height: '1px',
              background: 'linear-gradient(90deg, transparent, #0077FF, transparent)',
            }} />

            {/* Badge row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
              <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: '20px', fontWeight: 700, color: '#FFFFFF' }}>
                {t('pricing.pro_name')}
              </h3>
              <span style={{
                fontFamily: "'Inter', sans-serif", fontSize: '11px', letterSpacing: '0.5px',
                textTransform: 'uppercase', backgroundColor: 'rgba(0,119,255,0.2)',
                color: '#60B4FF', border: '1px solid rgba(0,119,255,0.5)',
                padding: '6px 14px', borderRadius: '100px',
                boxShadow: '0 0 12px rgba(0,119,255,0.3)', fontWeight: 700,
              }}>
                {t('pricing.recommended')}
              </span>
            </div>

            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#6B6B6B', marginBottom: '24px' }}>
              {t('pricing.pro_desc')}
            </p>

            <div style={{ marginBottom: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                <motion.span
                  key={pro.monthly}
                  initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: '36px', fontWeight: 800, letterSpacing: '-1.5px', color: '#FFFFFF' }}
                >
                  {pro.monthly}
                </motion.span>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#6B6B6B' }}>{pro.period}</span>
              </div>
              <motion.p
                key={pro.setup}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.18 }}
                style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#4d7aaa' }}
              >
                + {pro.setup} {t('pricing.oneTimeSetup')}
              </motion.p>
            </div>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px', flex: 1 }}>
              {proFeatures.map((feature, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CheckIcon />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#E0E0E0' }}>{feature}</span>
                </li>
              ))}
            </ul>

            <ShinyButton href="/checkout?plan=pro" className="w-full text-center">
              {t('pricing.pro_cta')}
            </ShinyButton>
          </motion.div>
        </div>

        {/* Trust line below both cards */}
        <p style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: '11px',
          color: 'rgba(255,255,255,0.25)', textAlign: 'center', marginTop: '28px',
          letterSpacing: '0.5px',
        }}>
          Bez dlouhodobé smlouvy · Zrušení kdykoliv
        </p>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .pricing-grid {
            grid-template-columns: 1fr !important;
          }
          /* Remove pro card scale on mobile — prevents overflow */
          .pricing-pro-card {
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
