'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

/* ── Count-up hook ── */
function useCountUp(target: number, active: boolean, delay = 0.6) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf: number;
    const origin = performance.now() + delay * 1000;
    const dur = 1800;
    const tick = (now: number) => {
      if (now < origin) { raf = requestAnimationFrame(tick); return; }
      const t = Math.min((now - origin) / dur, 1);
      setVal(Math.round((1 - Math.pow(1 - t, 3)) * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, delay]);
  return val;
}

/* ── Data ── */
const PLANS = [
  {
    id: 'starter',
    emoji: '⚡',
    name: 'STARTER',
    price: 24990,
    desc: 'Pro začínající podnikatele a OSVČ',
    delivery: '7–10 dnů',
    featured: false,
    features: [
      'Responzivní web (1–4 stránky)',
      'AI copywriting v češtině',
      'Základní SEO optimalizace',
      'Kontaktní formulář',
      'Google Analytics',
      'GDPR cookie lišta',
      '1 kolo revizí',
      '30 dnů podpory',
    ],
  },
  {
    id: 'pro',
    emoji: '🚀',
    name: 'PROFESIONÁL',
    price: 34990,
    desc: 'Pro firmy, co chtějí růst online',
    delivery: '10–14 dnů',
    featured: true,
    features: [
      'Vše ze Starter, plus:',
      'Až 8 stránek',
      'Pokročilé SEO (10 keywords)',
      'Blog modul + 3 články',
      'Integrace sociálních sítí',
      'PageSpeed 90+',
      'Rezervační systém (Calendly)',
      '2 kola revizí',
      '3 měsíce podpory',
    ],
  },
  {
    id: 'dom',
    emoji: '💎',
    name: 'DOMINANCE',
    price: 49990,
    desc: 'Kompletní digitální řešení',
    delivery: '14–21 dnů',
    featured: false,
    features: [
      'Vše z Profesionál, plus:',
      'Až 15 stránek',
      'SEO strategie (30+ keywords)',
      '6 blogových článků',
      'E-shop NEBO vícejazyčnost',
      'A/B testování',
      'Email marketing integrace',
      'PageSpeed 95+ garance',
      '3 kola revizí',
      '6 měsíců prioritní podpory',
    ],
  },
] as const;

/* ── Side card ── */
function SideCard({
  plan,
  delay,
  inView,
}: {
  plan: (typeof PLANS)[0] | (typeof PLANS)[2];
  delay: number;
  inView: boolean;
}) {
  const isStarter = plan.id === 'starter';
  const isDominance = plan.id === 'dom';
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ opacity: isStarter ? 0.85 : 1 }}
    >
      <motion.div
        whileHover={{ y: -6, boxShadow: '0 24px 60px rgba(0,0,0,0.09)' }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        style={{
          background: '#FFFFFF',
          borderRadius: 28,
          border: '1px solid #E5E7EB',
          padding: '36px 32px',
          display: 'flex',
          flexDirection: 'column',
          fontFamily: "'Inter', sans-serif",
          boxShadow: '0 2px 16px rgba(0,0,0,0.04)',
          cursor: 'default',
        }}
      >
        {/* Name */}
        <div style={{ marginBottom: isDominance ? 14 : 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 22 }}>{plan.emoji}</span>
            <span style={{ fontSize: 11, fontWeight: 800, color: '#9CA3AF', letterSpacing: '2px', textTransform: 'uppercase' as const }}>
              {plan.name}
            </span>
          </div>
          {isDominance && (
            <p style={{ fontSize: 12, color: '#999', margin: '6px 0 0', fontFamily: "'Inter', sans-serif" }}>
              Pro náročné
            </p>
          )}
        </div>

        {/* Price */}
        <div style={{ marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
            <span style={{ fontSize: 40, fontWeight: 800, color: '#111827', letterSpacing: '-1.5px', lineHeight: 1 }}>
              {plan.price.toLocaleString('cs-CZ')}
            </span>
            <span style={{ fontSize: 17, fontWeight: 600, color: '#374151' }}>Kč</span>
          </div>
          <p style={{ fontSize: 11, color: '#9CA3AF', margin: '4px 0 0' }}>bez DPH</p>
        </div>

        <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.6, marginBottom: 12 }}>{plan.desc}</p>

        <span style={{
          alignSelf: 'flex-start',
          background: '#F3F4F6',
          color: '#6B7280',
          borderRadius: 100,
          padding: '4px 12px',
          fontSize: 12,
          fontWeight: 600,
          marginBottom: 24,
        }}>
          🚀 {plan.delivery}
        </span>

        <hr style={{ border: 'none', borderTop: '1px solid #F3F4F6', marginBottom: 22 }} />

        <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1, listStyle: 'none', padding: 0, margin: '0 0 28px' }}>
          {plan.features.map((f, i) => (
            <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              {i === 0 && plan.id !== 'starter' ? (
                <span style={{ fontSize: 13, fontWeight: 700, color: '#6B7280' }}>{f}</span>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: 1 }}>
                    <path d="M3 8l3.5 3.5 6.5-7" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span style={{ fontSize: 13, color: '#374151', lineHeight: 1.5 }}>{f}</span>
                </>
              )}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' })}
          className="wd-side-btn"
          style={{
            width: '100%',
            padding: '14px',
            borderRadius: 14,
            border: isStarter ? '1.5px solid #ddd' : 'none',
            background: isStarter ? 'transparent' : '#222',
            color: isStarter ? '#374151' : '#FFFFFF',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: "'Inter', sans-serif",
            transition: 'all 0.25s ease',
          }}
          onMouseEnter={e => {
            if (isStarter) {
              (e.currentTarget as HTMLButtonElement).style.borderColor = '#FF6B00';
              (e.currentTarget as HTMLButtonElement).style.color = '#FF6B00';
              (e.currentTarget as HTMLButtonElement).style.background = '#FFF8F3';
            } else {
              (e.currentTarget as HTMLButtonElement).style.background = '#333';
            }
          }}
          onMouseLeave={e => {
            if (isStarter) {
              (e.currentTarget as HTMLButtonElement).style.borderColor = '#ddd';
              (e.currentTarget as HTMLButtonElement).style.color = '#374151';
              (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
            } else {
              (e.currentTarget as HTMLButtonElement).style.background = '#222';
            }
          }}
        >
          {isStarter ? 'Vybrat Starter' : 'Vybrat Dominance'} →
        </button>
      </motion.div>
    </motion.div>
  );
}

/* ── Featured (middle) card ── */
function FeaturedCard({ plan, inView }: { plan: (typeof PLANS)[1]; inView: boolean }) {
  const price = useCountUp(plan.price, inView);

  return (
    <motion.div
      initial={{ opacity: 0, y: 48, scale: 0.94 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      style={{ position: 'relative', zIndex: 10 }}
    >
      {/* Static radial glow at top */}
      <div style={{
        position: 'absolute',
        inset: '-60px -40px',
        background: 'radial-gradient(ellipse at 50% 0%, rgba(255,107,0,0.08), transparent 60%)',
        pointerEvents: 'none',
        zIndex: -2,
      }} />

      {/* Pulsing glow blob behind card */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          inset: '-40px',
          background: 'radial-gradient(ellipse at 50% 60%, rgba(255,107,0,0.4) 0%, transparent 68%)',
          filter: 'blur(28px)',
          pointerEvents: 'none',
          zIndex: -1,
        }}
      />

      {/* Card */}
      <div
        style={{
          background: '#0C0C0F',
          borderRadius: 28,
          border: '1px solid rgba(255,107,0,0.4)',
          padding: '48px 36px 36px',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 0 0 1px rgba(255,107,0,0.08), 0 40px 80px rgba(0,0,0,0.55), 0 0 80px rgba(255,107,0,0.12)',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {/* Grid texture */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          pointerEvents: 'none',
          zIndex: 0,
        }} />

        {/* Shimmer sweep */}
        <motion.div
          animate={{ x: ['-120%', '220%'] }}
          transition={{ duration: 2.8, delay: 1.8, repeat: Infinity, repeatDelay: 5, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: 0, left: 0,
            width: '45%', height: '100%',
            background: 'linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Top badge — grows down from top edge */}
        <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.55 }}
            style={{
              position: 'relative',
              overflow: 'hidden',
              background: 'linear-gradient(135deg, #FF6B00 0%, #FF9A00 100%)',
              color: '#fff',
              fontSize: 10,
              fontWeight: 900,
              letterSpacing: '2.5px',
              textTransform: 'uppercase' as const,
              padding: '7px 20px',
              borderRadius: '0 0 14px 14px',
              whiteSpace: 'nowrap' as const,
              boxShadow: '0 6px 24px rgba(255,107,0,0.55)',
            }}
          >
            ⭐ NEJOBLÍBENĚJŠÍ
            {/* Badge shine sweep */}
            <motion.div
              animate={{ x: ['-120%', '220%'] }}
              transition={{ duration: 1.4, delay: 2.5, repeat: Infinity, repeatDelay: 3.5 }}
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
                pointerEvents: 'none',
              }}
            />
          </motion.div>
        </div>

        {/* ── Main content (above grid z-index) ── */}
        <div style={{ position: 'relative', zIndex: 2 }}>

          {/* Plan label */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
            <span style={{ fontSize: 22 }}>{plan.emoji}</span>
            <span style={{ fontSize: 11, fontWeight: 800, color: 'rgba(255,138,0,0.95)', letterSpacing: '2.5px', textTransform: 'uppercase' as const }}>
              {plan.name}
            </span>
          </div>

          {/* Price — count up */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <span style={{
                fontSize: 54,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '-2px',
                lineHeight: 1,
                fontVariantNumeric: 'tabular-nums',
              }}>
                {price.toLocaleString('cs-CZ')}
              </span>
              <span style={{ fontSize: 22, fontWeight: 700, color: 'rgba(255,255,255,0.6)' }}>Kč</span>
            </div>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', margin: '5px 0 0' }}>bez DPH</p>
          </div>

          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, marginBottom: 14 }}>
            {plan.desc}
          </p>

          <span style={{
            display: 'inline-block',
            background: 'rgba(255,107,0,0.12)',
            color: '#FF8C00',
            border: '1px solid rgba(255,107,0,0.22)',
            borderRadius: 100,
            padding: '5px 14px',
            fontSize: 12,
            fontWeight: 600,
            marginBottom: 28,
          }}>
            🚀 {plan.delivery}
          </span>

          <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.07)', marginBottom: 22 }} />

          {/* Features — staggered entrance */}
          <ul style={{ display: 'flex', flexDirection: 'column', gap: 11, listStyle: 'none', padding: 0, margin: '0 0 32px' }}>
            {plan.features.map((f, i) => (
              <motion.li
                key={f}
                initial={{ opacity: 0, x: -14 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.55 + i * 0.07, ease: 'easeOut' }}
                style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}
              >
                {i === 0 ? (
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,138,0,0.95)' }}>{f}</span>
                ) : (
                  <>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: 1 }}>
                      <circle cx="8" cy="8" r="7" fill="rgba(255,107,0,0.14)" />
                      <path d="M5 8l2.5 2.5 3.5-4" stroke="#FF8C00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.72)', lineHeight: 1.5 }}>{f}</span>
                  </>
                )}
              </motion.li>
            ))}
          </ul>

          {/* CTA button */}
          <motion.button
            whileHover={{ scale: 1.03, boxShadow: '0 12px 40px rgba(255,107,0,0.6)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              width: '100%',
              padding: '17px',
              borderRadius: 14,
              border: 'none',
              background: 'linear-gradient(135deg, #FF6B00 0%, #FF9A00 100%)',
              color: '#fff',
              fontSize: 15,
              fontWeight: 800,
              cursor: 'pointer',
              fontFamily: "'Inter', sans-serif",
              boxShadow: '0 8px 32px rgba(255,107,0,0.45)',
              position: 'relative',
              overflow: 'hidden',
              letterSpacing: '0.2px',
            }}
          >
            {/* Button shimmer */}
            <motion.div
              animate={{ x: ['-120%', '220%'] }}
              transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)',
                pointerEvents: 'none',
              }}
            />
            <span style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              Vybrat Profesionál
              <motion.svg
                width="18" height="18" viewBox="0 0 18 18" fill="none"
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path d="M3 9h12M11 5l4 4-4 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </motion.svg>
            </span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Section ── */
export default function WDPricing() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.08 });

  const pro = PLANS[1];

  return (
    <section id="cenik" style={{ padding: '64px 24px 80px', background: '#FFFFFF', position: 'relative', overflow: 'hidden' }}>

      {/* Subtle radial bg tint */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '700px',
        height: '500px',
        background: 'radial-gradient(ellipse, rgba(255,107,0,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      <div ref={ref} style={{ maxWidth: '1180px', margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginBottom: 72 }}
        >
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 11, fontWeight: 700, letterSpacing: '2.5px',
            textTransform: 'uppercase', color: '#FF6B00', marginBottom: 16,
          }}>
            ● CENÍK
          </p>
          <h2 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(34px, 4.5vw, 56px)',
            fontWeight: 900, color: '#09090B',
            letterSpacing: '-2px', lineHeight: 1.05,
            margin: '0 0 18px',
          }}>
            Transparentní{' '}
            <span style={{
              background: 'linear-gradient(90deg, #FF6B00, #FF9A00)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              ceny.
            </span>
          </h2>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 18, color: '#6B7280',
            lineHeight: 1.6, maxWidth: 540, margin: '0 auto',
          }}>
            Fixní ceny. Žádné skryté poplatky. Víte přesně, co dostanete.
          </p>
        </motion.div>

        {/* ── Cards grid ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '28px',
          alignItems: 'center',
        }}>
          <SideCard plan={PLANS[0]} delay={0} inView={inView} />
          <FeaturedCard plan={pro} inView={inView} />
          <SideCard plan={PLANS[2]} delay={0.3} inView={inView} />
        </div>

        {/* ── Trust line ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginTop: 52, fontFamily: "'Inter', sans-serif" }}
        >
          <p style={{ color: '#6B7280', fontSize: 15 }}>
            Nevíte si rady s výběrem? Zarezervujte si{' '}
            <a
              href="#kontakt"
              onClick={(e) => { e.preventDefault(); document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' }); }}
              style={{ color: '#FF6B00', textDecoration: 'underline', fontWeight: 700 }}
            >
              15minutový hovor zdarma
            </a>
            {' '}a najdeme nejlepší řešení pro váš byznys.
          </p>
          <p style={{ fontSize: 12, color: '#bbb', marginTop: 8 }}>
            Všechny ceny jsou bez DPH · Platba fakturou · Žádné skryté poplatky
          </p>
        </motion.div>

      </div>

      {/* Responsive grid fix */}
      <style>{`
        @media (max-width: 900px) {
          #cenik > div > div:nth-of-type(2) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
