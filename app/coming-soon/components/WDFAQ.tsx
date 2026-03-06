'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

/* ─── Single accordion item ───────────────────────────────── */
function FAQItem({
  item, index, isOpen, onToggle, inView,
}: {
  item: { q: string; a: string };
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        style={{
          borderRadius: '16px',
          backgroundColor: '#FFFFFF',
          border: `1px solid ${isOpen ? 'rgba(255,107,0,0.25)' : 'rgba(0,0,0,0.08)'}`,
          boxShadow: isOpen
            ? '0 8px 32px rgba(255,107,0,0.08), 0 2px 8px rgba(0,0,0,0.04)'
            : '0 1px 6px rgba(0,0,0,0.04)',
          overflow: 'hidden',
          transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
        }}
      >
        {/* Question row */}
        <button
          onClick={onToggle}
          style={{
            width: '100%',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            gap: '16px',
            padding: '20px 24px',
            background: 'transparent', border: 'none',
            cursor: 'pointer', textAlign: 'left',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', flex: 1 }}>
            {/* Number */}
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px', fontWeight: 800,
              color: isOpen ? '#FF6B00' : '#9CA3AF',
              letterSpacing: '0.05em',
              flexShrink: 0, marginTop: '2px',
              transition: 'color 0.25s ease',
            }}>
              {String(index + 1).padStart(2, '0')}
            </span>

            <span style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '15px', fontWeight: 700,
              color: isOpen ? '#09090B' : '#374151',
              lineHeight: 1.4, letterSpacing: '-0.2px',
              transition: 'color 0.25s ease',
            }}>
              {item.q}
            </span>
          </div>

          {/* Toggle icon */}
          <motion.div
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0,
              backgroundColor: isOpen ? '#FF6B00' : 'rgba(0,0,0,0.06)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'background-color 0.25s ease',
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 1v10M1 6h10" stroke={isOpen ? '#FFFFFF' : '#A1A1AA'} strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </motion.div>
        </button>

        {/* Answer */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="answer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <div style={{
                padding: '0 24px 20px',
                paddingLeft: '24px',
              }}>
                {/* Top accent line */}
                <div style={{
                  height: '1px',
                  background: 'rgba(255,107,0,0.12)',
                  marginBottom: '16px',
                  marginLeft: '38px',
                }} />
                <div style={{ paddingLeft: '38px' }}>
                  {item.a.split('\n').map((line, i) => (
                    <p key={i} style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '14px', color: '#6B7280',
                      lineHeight: 1.7,
                      marginBottom: line === '' ? '8px' : '0',
                    }}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ─── Main export ─────────────────────────────────────────── */
export default function WDFAQ() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section
      id="faq"
      style={{ padding: '80px 24px', backgroundColor: '#FAFAFA', position: 'relative' }}
    >
      {/* Background orb */}
      <div style={{
        position: 'absolute', top: '10%', right: '5%',
        width: '400px', height: '400px',
        background: 'radial-gradient(ellipse, rgba(255,107,0,0.04) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>

        {/* Heading */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginBottom: '52px' }}
        >
          <h2 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(28px, 4vw, 44px)',
            fontWeight: 800, color: '#09090B',
            lineHeight: 1.15, letterSpacing: '-1px',
            marginBottom: '14px',
          }}>
            {t.faq.heading}
            <span style={{
              background: 'linear-gradient(90deg, #FF6B00, #FF8C00, #FFAA00, #FF6B00)',
              backgroundSize: '300% 300%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'wdFaqGrad 3.5s ease-in-out infinite',
              display: 'inline-block',
            }}>
              {t.faq.headingAccent}
            </span>
          </h2>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '15px', color: '#9CA3AF',
            maxWidth: '380px', margin: '0 auto', lineHeight: 1.7,
          }}>
            {t.faq.subheading}
          </p>
        </motion.div>

        {/* Accordion */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {t.faq.items.map((item, i) => (
            <FAQItem
              key={i}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              inView={inView}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes wdFaqGrad {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </section>
  );
}
