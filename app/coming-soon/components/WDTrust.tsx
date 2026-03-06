'use client';

import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Camera } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const ease = [0.22, 1, 0.36, 1] as const;

/* ─────────────────────────── section ───────────────────────────────── */
export default function WDTrust() {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const tr = t.trust;
  const [openBox, setOpenBox] = useState<number | null>(null);

  return (
    <section
      ref={ref}
      style={{
        background: '#FFFFFF',
        padding: '48px 24px 64px',
        overflow: 'visible',
      }}
    >
      <div
        className="wd-trust-grid"
        style={{
          maxWidth: '1152px', margin: '0 auto',
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '64px', alignItems: 'center',
        }}
      >
        {/* ─── LEFT COLUMN ─── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
        >
          {/* Tag */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <span style={{
              width: '7px', height: '7px', borderRadius: '50%',
              background: '#FF6B00', display: 'inline-block',
            }} />
            <span style={{
              fontFamily: "'JetBrains Mono', 'SF Mono', monospace",
              fontSize: '13px', fontWeight: 600,
              letterSpacing: '1.5px', textTransform: 'uppercase',
              color: '#FF6B00',
            }}>
              {tr.tag}
            </span>
          </div>

          {/* Heading */}
          <h2 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(32px, 4.5vw, 48px)',
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: '-1px',
            color: '#1A1A1A',
            margin: '0 0 28px',
          }}>
            {tr.heading1}<br />
            <span style={{ color: '#FF6B00' }}>{tr.heading2}</span>
          </h2>

          {/* Accordion boxes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px' }}>
            {tr.boxes.map((box: { emoji: string; title: string; desc: string }, i: number) => {
              const isOpen = openBox === i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.15 + i * 0.1, ease }}
                  onClick={() => setOpenBox(isOpen ? null : i)}
                  style={{
                    background: isOpen ? '#FFF8F0' : '#FFFFFF',
                    borderRadius: '12px',
                    padding: isOpen ? '20px 22px' : '16px 18px',
                    border: isOpen ? '2px solid #FF6B00' : '1px solid #E5E7EB',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                  whileHover={!isOpen ? { borderColor: 'rgba(255,107,0,0.5)' } : undefined}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '18px' }}>{box.emoji}</span>
                    <span style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '15px', fontWeight: 600,
                      color: '#1A1A1A',
                    }}>
                      {box.title}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      style={{
                        marginLeft: 'auto',
                        fontSize: '14px', color: '#9CA3AF',
                        display: 'inline-block', lineHeight: 1,
                      }}
                    >
                      ▾
                    </motion.span>
                  </div>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '13.5px', lineHeight: 1.7,
                          color: '#6B7280', margin: '12px 0 0',
                        }}>
                          {box.desc}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Founder profile row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5, ease }}
            style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
          >
            {/* LR gradient avatar */}
            <div style={{
              width: '40px', height: '40px', borderRadius: '50%', flexShrink: 0,
              background: 'linear-gradient(135deg, #FF6B00, #FFAA00)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px', fontWeight: 700, color: '#FFFFFF',
                letterSpacing: '-0.5px',
              }}>
                LR
              </span>
            </div>
            {/* Photo placeholder */}
            <div style={{
              width: '40px', height: '40px', borderRadius: '50%', flexShrink: 0,
              background: '#E5E7EB',
              marginLeft: '-20px',
              border: '2px solid #FFFFFF',
            }} />
            <div>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px', fontWeight: 700, color: '#1A1A1A',
                margin: 0, lineHeight: 1.3,
              }}>
                {tr.founderName}
              </p>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '12px', color: '#6B7280',
                margin: '1px 0 0', lineHeight: 1.3,
              }}>
                {tr.founderRole}
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginLeft: 'auto' }}>
              <span style={{
                width: '6px', height: '6px', borderRadius: '50%',
                background: '#22C55E', display: 'inline-block',
              }} />
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '11px', color: '#22C55E',
              }}>
                {tr.founderStatus}
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* ─── RIGHT COLUMN — Photo placeholder ─── */}
        <motion.div
          className="wd-trust-photo"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease }}
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            minHeight: '400px',
            borderRadius: '16px',
            backgroundColor: '#F5F5F5',
            border: '2px dashed #D4D4D4',
          }}
        >
          <Camera size={48} color="#A3A3A3" strokeWidth={1.5} />
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '15px',
            fontWeight: 500,
            color: '#A3A3A3',
            marginTop: '12px',
          }}>
            Fotka týmu
          </p>
        </motion.div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 768px) {
          .wd-trust-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .wd-trust-photo {
            order: -1;
          }
        }
      `}</style>
    </section>
  );
}
