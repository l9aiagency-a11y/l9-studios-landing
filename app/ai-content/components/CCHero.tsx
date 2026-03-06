'use client';

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export default function CCHero() {
  return (
    <section className="cc-hero-section" style={{ position: 'relative', padding: '140px 24px 80px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>

      {/* Dekorativní pozadí — vlastní overflow: hidden aby neořezával text */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        {/* Radiální zelený gradient */}
        <div style={{
          position: 'absolute',
          top: '-40%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '900px',
          height: '900px',
          background: 'radial-gradient(circle, rgba(0,232,123,0.08) 0%, rgba(0,232,123,0.03) 40%, transparent 70%)',
          animation: 'cc-pulse-glow 8s ease-in-out infinite',
        }} />

        {/* Grid overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse at 50% 30%, black 20%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, black 20%, transparent 70%)',
        }} />

        {/* Floating particles */}
        {[
          { left: '10%', delay: '0s', dur: '18s', size: '2px' },
          { left: '25%', delay: '3s', dur: '22s', size: '1.5px' },
          { left: '45%', delay: '1s', dur: '16s', size: '3px' },
          { left: '65%', delay: '5s', dur: '20s', size: '2px' },
          { left: '80%', delay: '2s', dur: '17s', size: '1.5px' },
          { left: '92%', delay: '4s', dur: '21s', size: '2.5px' },
        ].map((p, i) => (
          <div key={i} style={{
            position: 'absolute',
            bottom: '-10px',
            left: p.left,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            backgroundColor: '#00E87B',
            animation: `cc-float-up ${p.dur} ${p.delay} linear infinite`,
            opacity: 0.6,
          }} />
        ))}
      </div>

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(0,232,123,0.08)',
          border: '1px solid rgba(0,232,123,0.15)',
          borderRadius: '100px',
          padding: '7px 18px',
          marginBottom: '36px',
          position: 'relative',
        }}
      >
        <span style={{
          width: '7px',
          height: '7px',
          borderRadius: '50%',
          backgroundColor: '#00E87B',
          display: 'inline-block',
          animation: 'cc-blink 2s step-end infinite',
          flexShrink: 0,
        }} />
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', fontWeight: 500, color: '#00E87B', letterSpacing: '0.5px' }}>
          Přijímáme první uživatele do beta verze
        </span>
      </motion.div>

      {/* H1 */}
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontWeight: 800,
          fontSize: 'clamp(48px, 7vw, 88px)',
          letterSpacing: '-3px',
          lineHeight: 1.05,
          color: '#FAFAFA',
          width: '100%',
          marginBottom: '28px',
          position: 'relative',
          textAlign: 'center',
        }}
      >
        <span className="cc-h1-nowrap" style={{ display: 'block', whiteSpace: 'nowrap' }}>Jedno kliknutí. Jedno video.</span>
        <span style={{
          display: 'block',
          background: 'linear-gradient(135deg, #00E87B 0%, #00FF8A 50%, #7DFFC0 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontSize: 'clamp(52px, 8vw, 104px)',
        }}>
          Každý den.
        </span>
      </motion.h1>

      {/* Sub */}
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontWeight: 300,
          fontSize: 'clamp(16px, 2vw, 20px)',
          lineHeight: 1.6,
          color: '#A1A1AA',
          maxWidth: '560px',
          marginBottom: '48px',
          position: 'relative',
        }}
      >
        Zadejte téma a One-Click Studio vygeneruje scénář, namluvení vaším hlasem, AI avatara a dynamický střih. Hotové video za 10 minut.
      </motion.p>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}
        className="cc-cta-row"
        style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', position: 'relative', marginBottom: '48px' }}
      >
        <button
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: '#00E87B', color: '#09090B',
            fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '16px',
            padding: '16px 32px', borderRadius: '14px', border: 'none', cursor: 'pointer',
            transition: 'all 0.25s ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 40px rgba(0,232,123,0.35)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
        >
          Chci do beta verze →
        </button>
      </motion.div>

      {/* Social proof */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.0, ease: 'easeOut' }}
        style={{ display: 'flex', alignItems: 'center', gap: '12px', position: 'relative', marginBottom: '72px' }}
      >
        <div style={{ display: 'flex' }}>
          {['#2a7a4a', '#1a5c8a', '#7a2a6a', '#7a6a1a'].map((color, i) => (
            <div key={i} style={{
              width: '32px', height: '32px', borderRadius: '50%',
              background: `linear-gradient(135deg, ${color}, ${color}aa)`,
              border: '2px solid #09090B',
              marginLeft: i > 0 ? '-10px' : '0',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '11px', color: 'rgba(255,255,255,0.7)',
            }}>
              {['AK', 'MN', 'TH', 'PV'][i]}
            </div>
          ))}
        </div>
        <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: '13px', color: '#71717A' }}>
          <strong style={{ color: '#A1A1AA', fontWeight: 600 }}>200+ tvůrců</strong> ve waitlistu
        </span>
      </motion.div>

      {/* CSS Keyframes */}
      <style>{`
        @keyframes cc-pulse-glow {
          0%, 100% { opacity: 0.6; transform: translateX(-50%) scale(1); }
          50% { opacity: 1; transform: translateX(-50%) scale(1.1); }
        }
        @keyframes cc-float-up {
          0% { transform: translateY(0); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.3; }
          100% { transform: translateY(-100vh); opacity: 0; }
        }
        @keyframes cc-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes cc-progress {
          0% { width: 0%; }
          60% { width: 85%; }
          80% { width: 85%; }
          100% { width: 0%; }
        }
        @media (max-width: 640px) {
          .cc-hero-section {
            padding: calc(64px + 32px) 20px 48px !important;
          }
          .cc-h1-nowrap {
            white-space: normal !important;
          }
          .cc-cta-row {
            flex-direction: column !important;
            align-items: stretch !important;
          }
          .cc-cta-row button {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
