'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FadeUp from '@/components/ui/FadeUp';
import { useLanguage } from '@/lib/i18n';

export default function FAQ() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);

  const faqs = [
    { q: t('faq.q1'), a: t('faq.a1') },
    { q: t('faq.q2'), a: t('faq.a2') },
    { q: t('faq.q3'), a: t('faq.a3') },
    { q: t('faq.q4'), a: t('faq.a4') },
    { q: t('faq.q5'), a: t('faq.a5') },
    { q: t('faq.q6'), a: t('faq.a6') },
    { q: t('faq.q7'), a: t('faq.a7') },
    { q: t('faq.q8'), a: t('faq.a8') },
    { q: t('faq.q9'), a: t('faq.a9') },
    { q: t('faq.q10'), a: t('faq.a10') },
  ];

  return (
    <section
      id="faq"
      style={{
        padding: '96px 24px',
        backgroundColor: '#050505',
      }}
    >
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <FadeUp>
            <p className="section-label" style={{ justifyContent: 'center' }}>{t('faq.label')}</p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: 'clamp(28px, 4vw, 44px)',
                letterSpacing: '-1.5px',
                color: '#FFFFFF',
              }}
            >
              {t('faq.heading')}
            </h2>
          </FadeUp>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 * i, ease: 'easeOut' }}
              viewport={{ once: true }}
            >
              <button
                id={`faq-btn-${i}`}
                aria-expanded={open === i}
                aria-controls={`faq-panel-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
                onMouseEnter={(e) => {
                  if (open !== i) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.02)';
                }}
                onMouseLeave={(e) => {
                  if (open !== i) e.currentTarget.style.backgroundColor = 'transparent';
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  padding: '20px 24px',
                  backgroundColor: open === i ? '#0E0E0E' : 'transparent',
                  border: `1px solid ${open === i ? 'rgba(0,119,255,0.2)' : 'rgba(255,255,255,0.06)'}`,
                  borderRadius: open === i ? '14px 14px 0 0' : '14px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s',
                }}
              >
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    fontWeight: 500,
                    color: open === i ? '#FFFFFF' : '#E0E0E0',
                    lineHeight: 1.4,
                  }}
                >
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ flexShrink: 0 }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 3v10M3 8h10" stroke={open === i ? '#0077FF' : '#6B6B6B'} strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </motion.div>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div
                      style={{
                        padding: '16px 24px 20px',
                        backgroundColor: '#0E0E0E',
                        border: '1px solid rgba(0,119,255,0.2)',
                        borderTop: 'none',
                        borderRadius: '0 0 14px 14px',
                      }}
                    >
                      <p style={{ fontSize: '14px', color: '#A0A0A0', lineHeight: 1.7 }}>
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
