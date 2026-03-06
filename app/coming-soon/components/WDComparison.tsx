'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ROWS = [
  { label: 'Dodání',      agency: '4–8 týdnů',               l9: '5–14 dní',          l9Icon: '⚡' },
  { label: 'Cena',        agency: '50 000–150 000 Kč',       l9: 'Od 24 900 Kč',      l9Icon: '💰' },
  { label: 'Obsah',       agency: 'Dodáváte vy',             l9: 'Vytvoříme za vás',  l9Icon: '✍️' },
  { label: 'Vlastnictví', agency: 'Závislost na agentuře',   l9: '100% váš kód',      l9Icon: '🔑' },
];

export default function WDComparison() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section
      style={{ padding: '80px 24px', backgroundColor: '#FFFFFF', position: 'relative', overflow: 'hidden' }}
    >
      {/* Background orb */}
      <div style={{
        position: 'absolute', bottom: '0', left: '50%', transform: 'translateX(-50%)',
        width: '700px', height: '400px',
        background: 'radial-gradient(ellipse, rgba(255,107,0,0.04) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '760px', margin: '0 auto' }} ref={sectionRef}>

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
            Proč ne agentura?
          </div>
          <h2 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(24px, 3.2vw, 38px)',
            fontWeight: 800, color: '#111827',
            lineHeight: 1.15, letterSpacing: '-0.7px',
            marginBottom: '12px',
          }}>
            Stejný výsledek. <span style={{ color: '#FF6B00' }}>Zlomek ceny a čekání.</span>
          </h2>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '15px', color: '#6B7280',
            maxWidth: '400px', margin: '0 auto', lineHeight: 1.7,
          }}>
            Tradiční agentury mají velké týmy a ještě větší overhead. My ne.
          </p>
        </motion.div>

        {/* Comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          style={{
            borderRadius: '24px',
            border: '1.5px solid rgba(0,0,0,0.07)',
            overflow: 'hidden',
            boxShadow: '0 8px 32px rgba(0,0,0,0.06)',
          }}
        >
          {/* Header row */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
            backgroundColor: '#F9FAFB',
            borderBottom: '1px solid rgba(0,0,0,0.07)',
          }}>
            <div style={{ padding: '16px 20px' }} />
            <div style={{
              padding: '16px 20px',
              borderLeft: '1px solid rgba(0,0,0,0.07)',
              textAlign: 'center',
            }}>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '12px', fontWeight: 700, color: '#9CA3AF',
                letterSpacing: '0.05em', textTransform: 'uppercase' as const,
              }}>
                Tradiční agentura
              </p>
            </div>
            <div style={{
              padding: '16px 20px',
              background: 'linear-gradient(135deg, rgba(255,107,0,0.06), rgba(255,170,0,0.04))',
              borderLeft: '1px solid rgba(255,107,0,0.15)',
              textAlign: 'center',
            }}>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '12px', fontWeight: 800, color: '#FF6B00',
                letterSpacing: '0.05em', textTransform: 'uppercase' as const,
              }}>
                L9 Studios ✦
              </p>
            </div>
          </div>

          {/* Data rows */}
          {ROWS.map((row, i) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.25 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
                borderBottom: i < ROWS.length - 1 ? '1px solid rgba(0,0,0,0.05)' : 'none',
              }}
            >
              {/* Label */}
              <div style={{
                padding: '18px 20px',
                display: 'flex', alignItems: 'center',
              }}>
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '13px', fontWeight: 700, color: '#374151',
                }}>
                  {row.label}
                </p>
              </div>

              {/* Agency column */}
              <div style={{
                padding: '18px 20px',
                borderLeft: '1px solid rgba(0,0,0,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '13px', color: '#9CA3AF', fontWeight: 500,
                  textAlign: 'center', lineHeight: 1.4,
                }}>
                  {row.agency}
                </p>
              </div>

              {/* L9 column */}
              <div style={{
                padding: '18px 20px',
                background: 'linear-gradient(135deg, rgba(255,107,0,0.04), rgba(255,170,0,0.03))',
                borderLeft: '1px solid rgba(255,107,0,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              }}>
                <span style={{ fontSize: '14px' }}>{row.l9Icon}</span>
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '13px', fontWeight: 700, color: '#111827',
                  textAlign: 'center', lineHeight: 1.4,
                }}>
                  {row.l9}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Footer note */}
          <div style={{
            padding: '16px 20px',
            background: 'linear-gradient(135deg, rgba(255,107,0,0.05), rgba(255,170,0,0.03))',
            borderTop: '1px solid rgba(255,107,0,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          }}>
            <span style={{ fontSize: '14px' }}>🏆</span>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px', color: '#FF6B00', fontWeight: 700,
              textAlign: 'center',
            }}>
              L9 Studios: Výsledek agentury za cenu freelancera
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
