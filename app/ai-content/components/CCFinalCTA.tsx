'use client';

import { motion } from 'framer-motion';

export default function CCFinalCTA() {
  const scrollToPricing = () => {
    window.scrollTo({ top: document.body.scrollHeight * 0.68, behavior: 'smooth' });
  };

  return (
    <section style={{ padding: '140px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      {/* Green glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '900px', height: '500px',
        background: 'radial-gradient(ellipse, rgba(0,232,123,0.1) 0%, transparent 70%)',
        pointerEvents: 'none',
        animation: 'cc-cta-pulse 6s ease-in-out infinite',
      }} />
      {/* Grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse at 50% 50%, black 20%, transparent 70%)',
        WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, black 20%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Label */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase', color: '#00E87B', marginBottom: '24px', position: 'relative' }}
      >
        Připraveni začít?
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        style={{
          fontFamily: "'Outfit', sans-serif", fontWeight: 800,
          fontSize: 'clamp(36px, 6vw, 64px)',
          color: '#FAFAFA', letterSpacing: '-2.5px', marginBottom: '20px', position: 'relative',
          lineHeight: 1.05,
        }}
      >
        Přestaňte točit.<br />
        <span style={{
          background: 'linear-gradient(135deg, #00E87B 0%, #00FF8A 60%, #7DFFC0 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          Začněte publikovat.
        </span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        style={{ fontFamily: "'Outfit', sans-serif", fontSize: '18px', color: '#A1A1AA', maxWidth: '520px', margin: '0 auto 52px', lineHeight: 1.6, position: 'relative' }}
      >
        Prvních 100 uživatelů dostane{' '}
        <strong style={{ color: '#00E87B', fontWeight: 600 }}>30% slevu navždy</strong>.{' '}
        Bez kreditní karty. Zrušení kdykoliv.
      </motion.p>

      {/* Big CTA button */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 180, damping: 18 }}
        style={{ position: 'relative', display: 'inline-block' }}
      >
        <motion.button
          whileHover={{ scale: 1.05, y: -4 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          onClick={scrollToPricing}
          style={{
            padding: '22px 56px',
            background: 'linear-gradient(135deg, #00E87B 0%, #00FF8A 100%)',
            color: '#09090B',
            fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 'clamp(17px, 2.5vw, 21px)',
            border: 'none', borderRadius: '18px', cursor: 'pointer',
            boxShadow: '0 8px 48px rgba(0,232,123,0.45), 0 0 0 1px rgba(0,232,123,0.25)',
            letterSpacing: '-0.3px',
            position: 'relative',
            zIndex: 1,
          }}
        >
          Vybrat balíček a začít →
        </motion.button>
        {/* Animated glow ring */}
        <div style={{
          position: 'absolute', inset: '-6px',
          borderRadius: '24px',
          background: 'radial-gradient(ellipse, rgba(0,232,123,0.25) 0%, transparent 70%)',
          filter: 'blur(16px)',
          zIndex: 0,
          animation: 'cc-cta-pulse 3s ease-in-out infinite',
        }} />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.35 }}
        style={{ fontFamily: "'Outfit', sans-serif", fontSize: '13px', color: '#52525B', marginTop: '28px', position: 'relative' }}
      >
        Žádný spam. Žádná kreditní karta. Jen přístup do budoucnosti video obsahu.
      </motion.p>

      <style>{`
        @keyframes cc-cta-pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
      `}</style>
    </section>
  );
}
