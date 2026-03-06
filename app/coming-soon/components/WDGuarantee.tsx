'use client';

import { motion } from 'framer-motion';

const PILLARS = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
      </svg>
    ),
    title: '0 Kč za první návrh',
    text: 'Neplatíte žádnou zálohu jen za to, že si plácneme. První návrh je zdarma a nezávazně.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: '100% Spokojenost',
    text: 'Fakturujeme až ve chvíli, kdy odsouhlasíte, že jdeme správným směrem.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 9.9-1" />
      </svg>
    ),
    title: 'Žádné závazky',
    text: 'Nelíbí se vám návrh? Můžete kdykoliv odejít. Kód a design ale zůstává nám.',
  },
];

export default function WDGuarantee() {
  return (
    <section style={{
      backgroundColor: '#FFFFFF',
      padding: 'clamp(72px, 10vw, 120px) clamp(20px, 5vw, 56px)',
    }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: 'linear-gradient(145deg, #FFFAF7 0%, #FFF5EE 50%, #FFFAF7 100%)',
            borderRadius: '32px',
            border: '1px solid rgba(255,107,0,0.12)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 24px 64px rgba(255,107,0,0.06)',
            padding: 'clamp(40px, 6vw, 72px)',
            textAlign: 'center',
          }}
        >

          {/* Shield icon */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1], delay: 0.1 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '72px',
              height: '72px',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, #FF6B00, #FF8C00)',
              boxShadow: '0 8px 32px rgba(255,107,0,0.30)',
              marginBottom: '28px',
              color: '#FFFFFF',
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
          </motion.div>

          {/* Heading */}
          <h2 style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(26px, 4vw, 44px)',
            letterSpacing: '-1.2px',
            lineHeight: 1.15,
            color: '#09090B',
            marginBottom: '16px',
          }}>
            Neplatíte za sliby.{' '}
            <span style={{
              backgroundImage: 'linear-gradient(135deg, #FF6B00, #FF8C00)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Platíte za výsledek.
            </span>
          </h2>

          {/* Subtitle */}
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(15px, 1.6vw, 18px)',
            color: '#6B7280',
            lineHeight: 1.65,
            marginBottom: '32px',
            maxWidth: '560px',
            margin: '0 auto 32px',
          }}>
            Tvorba webu je obvykle sázka na nejistotu. S námi nic neriskujete.
          </p>

          {/* Main guarantee text */}
          <div style={{
            background: 'rgba(255,255,255,0.7)',
            borderRadius: '16px',
            border: '1px solid rgba(255,107,0,0.08)',
            padding: 'clamp(20px, 3vw, 32px)',
            marginBottom: '40px',
            backdropFilter: 'blur(8px)',
          }}>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(14px, 1.4vw, 17px)',
              fontWeight: 500,
              color: '#374151',
              lineHeight: 1.8,
              maxWidth: '680px',
              margin: '0 auto',
            }}>
              Jsme si absolutně jistí, že náš přístup kombinující umělou inteligenci a čistý kód funguje.
              Proto jsme odstranili veškeré riziko na vaší straně. Náš slib je jednoduchý:{' '}
              <strong style={{ color: '#09090B', fontWeight: 700 }}>
                Dodáme vám úvodní návrh vašeho nového webu.
              </strong>{' '}
              Pokud nebudete nadšeni z toho, co uvidíte, neplatíte ani korunu a rozloučíme se jako přátelé.
              Žádné skryté poplatky, žádné háčky.
            </p>
          </div>

          {/* 3 pillars */}
          <div
            className="wd-guarantee-pillars"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '0',
              borderTop: '1px solid rgba(0,0,0,0.07)',
              paddingTop: '36px',
            }}
          >
            {PILLARS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.1 }}
                style={{
                  padding: '0 clamp(12px, 2vw, 28px)',
                  borderRight: i < 2 ? '1px solid rgba(0,0,0,0.07)' : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                {/* Icon */}
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'rgba(255,107,0,0.08)',
                  color: '#FF6B00',
                  flexShrink: 0,
                }}>
                  {p.icon}
                </div>

                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 'clamp(13px, 1.2vw, 15px)',
                  fontWeight: 700,
                  color: '#09090B',
                  margin: 0,
                }}>
                  {p.title}
                </p>
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 'clamp(12px, 1.1vw, 13px)',
                  color: '#9CA3AF',
                  lineHeight: 1.6,
                  margin: 0,
                }}>
                  {p.text}
                </p>
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .wd-guarantee-pillars {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
          .wd-guarantee-pillars > div {
            border-right: none !important;
            border-bottom: 1px solid rgba(0,0,0,0.07);
            padding-bottom: 28px !important;
          }
          .wd-guarantee-pillars > div:last-child {
            border-bottom: none !important;
            padding-bottom: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
