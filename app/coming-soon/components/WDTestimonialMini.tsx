'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const TESTIMONIALS = [
  {
    quote: 'Za dva týdny jsem měl nový web a hned první měsíc přišly tři poptávky z Googlu. Nechápu, proč jsem s tím čekal tak dlouho.',
    name: 'Tomáš N.',
    role: 'Truhlář, Praha',
    avatar: 'TN',
    rating: 5,
    color: '#FF6B00',
  },
  {
    quote: 'Konečně web, za který se nemusím stydět. Komunikace byla rychlá, cena odpovídala a výsledek předčil očekávání.',
    name: 'Petra K.',
    role: 'Majitelka salonu krásy',
    avatar: 'PK',
    rating: 5,
    color: '#FF8C00',
  },
  {
    quote: 'Myslela jsem, že web pro účetní kancelář bude nuda. L9 z toho udělali věc, na kterou jsem hrdá. A lidé se skutečně ozývají.',
    name: 'Jana M.',
    role: 'Účetní kancelář Brno',
    avatar: 'JM',
    rating: 5,
    color: '#FFAA00',
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div style={{ display: 'flex', gap: '2px' }}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#FF6B00">
          <path d="M7 1l1.545 3.13 3.455.502-2.5 2.437.59 3.44L7 8.885l-3.09 1.624.59-3.44L2 4.632l3.455-.502L7 1z" />
        </svg>
      ))}
    </div>
  );
}

export default function WDTestimonialMini() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section
      style={{ padding: '80px 24px', backgroundColor: '#F9FAFB', position: 'relative', overflow: 'hidden' }}
    >
      {/* Ambient left orb */}
      <div style={{
        position: 'absolute', top: '0', left: '-5%',
        width: '500px', height: '500px',
        background: 'radial-gradient(ellipse, rgba(255,107,0,0.04) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1080px', margin: '0 auto' }} ref={sectionRef}>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '4px 14px', borderRadius: '100px', marginBottom: '16px',
            backgroundColor: 'rgba(255,107,0,0.08)', border: '1px solid rgba(255,107,0,0.18)',
            fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 700, color: '#FF6B00',
          }}>
            ⭐ Recenze klientů
          </div>
          <h2 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(24px, 3.2vw, 38px)',
            fontWeight: 800, color: '#111827',
            lineHeight: 1.15, letterSpacing: '-0.7px',
          }}>
            Řekli to lépe než my
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="wd-testimonial-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              style={{
                borderRadius: '20px',
                backgroundColor: '#FFFFFF',
                border: '1.5px solid rgba(0,0,0,0.07)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                padding: '24px 26px',
                display: 'flex', flexDirection: 'column', gap: '16px',
              }}
            >
              {/* Stars + Google badge */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Stars count={t.rating} />
                {/* Google badge */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '5px',
                  padding: '3px 8px', borderRadius: '6px',
                  backgroundColor: 'rgba(66,133,244,0.06)',
                  border: '1px solid rgba(66,133,244,0.12)',
                }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '10px', fontWeight: 700, color: '#4285F4' }}>Google</span>
                </div>
              </div>

              {/* Quote */}
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px', color: '#374151',
                lineHeight: 1.7, flex: 1,
                fontStyle: 'italic',
              }}>
                „{t.quote}"
              </p>

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingTop: '4px', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
                {/* Avatar initials */}
                <div style={{
                  width: '36px', height: '36px', borderRadius: '50%', flexShrink: 0,
                  background: `linear-gradient(135deg, ${t.color}22, ${t.color}11)`,
                  border: `1.5px solid ${t.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '11px', fontWeight: 800, color: t.color,
                }}>
                  {t.avatar}
                </div>
                <div>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 700, color: '#111827', marginBottom: '1px' }}>
                    {t.name}
                  </p>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#9CA3AF', fontWeight: 500 }}>
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginTop: '32px' }}
        >
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '13px', color: '#9CA3AF',
          }}>
            ⭐⭐⭐⭐⭐ &nbsp;Průměrné hodnocení{' '}
            <span style={{ fontWeight: 700, color: '#374151' }}>4,9 / 5</span>
            {' '}· Více než{' '}
            <span style={{ fontWeight: 700, color: '#374151' }}>50 spokojených klientů</span>
          </p>
        </motion.div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .wd-testimonial-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
