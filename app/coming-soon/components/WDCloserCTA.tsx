'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function WDCloserCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });

  return (
    <section
      ref={sectionRef}
      style={{ padding: '80px 24px', backgroundColor: '#FFFFFF', position: 'relative', overflow: 'hidden' }}
    >
      {/* Ambient glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '700px', height: '400px',
        background: 'radial-gradient(ellipse, rgba(255,107,0,0.07) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '4px 14px', borderRadius: '100px', marginBottom: '24px',
            backgroundColor: 'rgba(255,107,0,0.08)', border: '1px solid rgba(255,107,0,0.2)',
            fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 700, color: '#FF6B00',
          }}>
            🚀 Sloty jsou omezené — přijímáme 3 projekty měsíčně
          </div>
        </motion.div>

        {/* H2 */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(28px, 4vw, 46px)',
            fontWeight: 800, color: '#09090B',
            lineHeight: 1.15, letterSpacing: '-1px',
            marginBottom: '16px',
          }}
        >
          Váš nový web může být{' '}
          <span style={{
            background: 'linear-gradient(90deg, #FF6B00, #FF8C00, #FFAA00)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            online za 14 dní.
          </span>
        </motion.h2>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '16px', color: '#6B7280',
            lineHeight: 1.7, marginBottom: '36px',
          }}
        >
          Získejte bezplatný návrh a cenovou nabídku do 24 hodin.
          Bez závazků, bez zbytečných schůzek.
        </motion.p>

        {/* CTA button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'inline-block', position: 'relative' }}
        >
          {/* Pulsing glow */}
          <motion.div
            animate={{ opacity: [0.3, 0.55, 0.3], scale: [1, 1.12, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute', inset: '-10px',
              borderRadius: '100px',
              background: 'radial-gradient(ellipse, rgba(255,107,0,0.4) 0%, transparent 70%)',
              filter: 'blur(8px)',
              pointerEvents: 'none',
            }}
          />
          <motion.a
            href="#kontakt"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            style={{
              position: 'relative',
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '16px 36px',
              borderRadius: '100px',
              background: 'linear-gradient(135deg, #FF6B00, #FF8C00)',
              fontFamily: "'Inter', sans-serif",
              fontSize: '16px', fontWeight: 700, color: '#FFFFFF',
              letterSpacing: '0.01em',
              textDecoration: 'none',
              boxShadow: '0 6px 24px rgba(255,107,0,0.45)',
              whiteSpace: 'nowrap' as const,
            }}
          >
            Získat návrh zdarma
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.a>
        </motion.div>

        {/* Trust micro-copy */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.38 }}
          style={{ marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' as const }}
        >
          {[
            { icon: '✓', text: 'Odpověď do 24 hodin' },
            { icon: '✓', text: 'Nezávazná konzultace' },
            { icon: '✓', text: 'Žádné skryté poplatky' },
          ].map(({ icon, text }) => (
            <div key={text} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ color: '#FF6B00', fontWeight: 700, fontSize: '13px' }}>{icon}</span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#6B7280' }}>{text}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
