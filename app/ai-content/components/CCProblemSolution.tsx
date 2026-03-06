'use client';

import { motion } from 'framer-motion';

const cards = [
  {
    icon: (
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none" style={{ position: 'absolute', right: '-16px', bottom: '-16px', opacity: 0.04 }}>
        <rect x="10" y="20" width="100" height="80" rx="6" stroke="#00E87B" strokeWidth="3" fill="none"/>
        <rect x="24" y="36" width="28" height="28" rx="4" stroke="#00E87B" strokeWidth="2" fill="none"/>
        <rect x="24" y="72" width="72" height="8" rx="2" stroke="#00E87B" strokeWidth="2" fill="none"/>
        <line x1="60" y1="36" x2="96" y2="36" stroke="#00E87B" strokeWidth="2"/>
        <line x1="60" y1="48" x2="88" y2="48" stroke="#00E87B" strokeWidth="2"/>
        <line x1="60" y1="60" x2="80" y2="60" stroke="#00E87B" strokeWidth="2"/>
      </svg>
    ),
    emoji: '⏰',
    headline: 'Hodiny u střihačky',
    pain: 'Natočit, sestříhat, přidat titulky, exportovat, nahrát. Každý den dokola. Algoritmy trestají pauzy — a vy trestáte sebe.',
    solution: 'Zadáte téma ráno — video máte za 10 minut.',
    gradient: 'linear-gradient(135deg, #1a1a1d 0%, #0f0f11 100%)',
  },
  {
    icon: (
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none" style={{ position: 'absolute', right: '-16px', bottom: '-16px', opacity: 0.04 }}>
        <path d="M20 100 L20 60 L40 70 L60 40 L80 55 L100 20 L100 100 Z" stroke="#00E87B" strokeWidth="3" fill="none"/>
        <line x1="20" y1="100" x2="100" y2="100" stroke="#00E87B" strokeWidth="2"/>
        <circle cx="40" cy="70" r="4" stroke="#00E87B" strokeWidth="2" fill="none"/>
        <circle cx="60" cy="40" r="4" stroke="#00E87B" strokeWidth="2" fill="none"/>
        <circle cx="80" cy="55" r="4" stroke="#00E87B" strokeWidth="2" fill="none"/>
        <circle cx="100" cy="20" r="4" stroke="#00E87B" strokeWidth="2" fill="none"/>
      </svg>
    ),
    emoji: '💸',
    headline: 'Desítky tisíc za agenturu',
    pain: 'Jedno profesionální video = herec, studio, střihač, 15 000+ Kč. Pro e-shop s 50 produkty? Nemyslitelné.',
    solution: 'Prémiová kvalita za cenu jednoho agenturního videa měsíčně.',
    gradient: 'linear-gradient(135deg, #1a1a1d 0%, #110f0f 100%)',
  },
  {
    icon: (
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none" style={{ position: 'absolute', right: '-16px', bottom: '-16px', opacity: 0.04 }}>
        <circle cx="60" cy="50" r="28" stroke="#00E87B" strokeWidth="3" fill="none"/>
        <path d="M60 22 L60 50" stroke="#00E87B" strokeWidth="2"/>
        <path d="M60 50 L78 62" stroke="#00E87B" strokeWidth="2"/>
        <circle cx="60" cy="50" r="4" fill="#00E87B"/>
        <path d="M28 90 Q60 75 92 90" stroke="#00E87B" strokeWidth="2" fill="none"/>
        <line x1="45" y1="100" x2="75" y2="100" stroke="#00E87B" strokeWidth="2"/>
      </svg>
    ),
    emoji: '😫',
    headline: 'Vyhoření z tvorby',
    pain: '52 % tvůrců zažívá vyhoření. Neustálý tlak publikovat, být originální, neopakovat se. Každý den znovu.',
    solution: 'Konzistentní publikování 365 dní v roce. Bez únavy.',
    gradient: 'linear-gradient(135deg, #1a1a1d 0%, #0f1115 100%)',
  },
];

export default function CCProblemSolution() {
  return (
    <section style={{ padding: '96px 24px', position: 'relative' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '11px', fontWeight: 500, letterSpacing: '2px',
            textTransform: 'uppercase', color: '#71717A',
            textAlign: 'center', marginBottom: '48px',
          }}
        >
          Proč to potřebujete
        </motion.p>

        {/* Cards */}
        <div className="cc-problem-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', marginBottom: '56px' }}>
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.3, ease: 'easeOut' } }}
              style={{
                background: card.gradient,
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '20px',
                padding: '32px',
                cursor: 'default',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 2px 20px rgba(0,0,0,0.3)',
                transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(0,232,123,0.25)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,232,123,0.08)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.06)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
              }}
            >
              {/* Watermark icon */}
              {card.icon}

              {/* Top accent line */}
              <div style={{ position: 'absolute', top: 0, left: '24px', right: '24px', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,232,123,0.15), transparent)' }} />

              <div style={{ fontSize: '44px', marginBottom: '20px', lineHeight: 1 }}>{card.emoji}</div>

              <h3 style={{
                fontFamily: "'Outfit', sans-serif", fontWeight: 700,
                fontSize: '21px', color: '#FAFAFA', marginBottom: '12px', letterSpacing: '-0.3px',
              }}>
                {card.headline}
              </h3>

              <p style={{
                fontFamily: "'Outfit', sans-serif", fontSize: '14px',
                lineHeight: 1.7, color: '#71717A', marginBottom: '24px',
              }}>
                {card.pain}
              </p>

              {/* Divider */}
              <div style={{ height: '1px', background: 'rgba(255,255,255,0.04)', marginBottom: '20px' }} />

              {/* Solution */}
              <div style={{
                padding: '14px 18px',
                background: 'rgba(0,232,123,0.06)',
                borderRadius: '10px',
                borderLeft: '2px solid #00E87B',
              }}>
                <p style={{
                  fontFamily: "'Outfit', sans-serif", fontWeight: 500,
                  fontSize: '14px', color: '#00E87B', lineHeight: 1.5,
                }}>
                  ✓ {card.solution}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            fontFamily: "'Outfit', sans-serif", fontWeight: 600,
            fontSize: 'clamp(20px, 2.5vw, 26px)',
            color: '#FAFAFA', textAlign: 'center',
          }}
        >
          One-Click Studio to vyřeší.{' '}
          <span style={{ color: '#00E87B' }}>Všechno.</span>
        </motion.p>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .cc-problem-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
