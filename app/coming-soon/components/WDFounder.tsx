'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/* ─── Single orbital diagram ─────────────────────────────── */
interface OrbitalProps {
  centerLabel: string;
  centerBg: string;
  centerTextColor: string;
  nodes: { emoji: string; label: string }[];
  orbitBorderColor: string;
  durationSec: number;
  direction: 1 | -1;   // 1 = clockwise, -1 = counter-clockwise
  topLabel: string;
  topLabelColor: string;
  inView: boolean;
  delay?: number;
}

function OrbitalDiagram({
  centerLabel, centerBg, centerTextColor,
  nodes, orbitBorderColor, durationSec, direction,
  topLabel, topLabelColor, inView, delay = 0,
}: OrbitalProps) {
  const SIZE    = 260;
  const CENTER  = SIZE / 2;
  const ORBIT_R = 96;
  const SAT_D   = 40;  // satellite diameter

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}
    >
      {/* Top label */}
      <span style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '10px', fontWeight: 700,
        letterSpacing: '1.8px', textTransform: 'uppercase' as const,
        color: topLabelColor,
      }}>
        {topLabel}
      </span>

      {/* Diagram canvas */}
      <div style={{ position: 'relative', width: SIZE, height: SIZE }}>

        {/* Dashed orbit ring */}
        <div style={{
          position:    'absolute',
          top:         CENTER - ORBIT_R,
          left:        CENTER - ORBIT_R,
          width:       ORBIT_R * 2,
          height:      ORBIT_R * 2,
          borderRadius:'50%',
          border:      `1.5px dashed ${orbitBorderColor}`,
          pointerEvents:'none',
        }} />

        {/* Central hub */}
        <div style={{
          position:       'absolute',
          left:           CENTER - 32,
          top:            CENTER - 32,
          width:          64,
          height:         64,
          borderRadius:   '50%',
          background:     centerBg,
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'center',
          boxShadow:      '0 4px 20px rgba(0,0,0,0.15)',
          zIndex:         5,
        }}>
          <span style={{
            fontFamily:  "'Inter', sans-serif",
            fontSize:    '16px', fontWeight: 800,
            color:       centerTextColor,
            letterSpacing: '-0.5px',
          }}>
            {centerLabel}
          </span>
        </div>

        {/* Rotating orbit group */}
        <motion.div
          animate={{ rotate: direction === 1 ? 360 : -360 }}
          transition={{ duration: durationSec, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'absolute', inset: 0 }}
        >
          {nodes.map((node, i) => {
            const angleDeg = (360 / nodes.length) * i - 90;
            const rad      = (angleDeg * Math.PI) / 180;
            const cx       = CENTER + Math.cos(rad) * ORBIT_R;
            const cy       = CENTER + Math.sin(rad) * ORBIT_R;

            return (
              /* Counter-rotate so emoji + label stay upright */
              <motion.div
                key={i}
                animate={{ rotate: direction === 1 ? -360 : 360 }}
                transition={{ duration: durationSec, repeat: Infinity, ease: 'linear' }}
                style={{
                  position:       'absolute',
                  left:           cx - SAT_D / 2,
                  top:            cy - SAT_D / 2,
                  width:          SAT_D,
                  height:         SAT_D,
                  display:        'flex',
                  flexDirection:  'column',
                  alignItems:     'center',
                }}
              >
                {/* Satellite circle */}
                <div style={{
                  width:        SAT_D,
                  height:       SAT_D,
                  borderRadius: '50%',
                  background:   '#FFFFFF',
                  border:       '1px solid #E5E7EB',
                  boxShadow:    '0 2px 10px rgba(0,0,0,0.07)',
                  display:      'flex',
                  alignItems:   'center',
                  justifyContent:'center',
                  fontSize:     '16px',
                  flexShrink:   0,
                }}>
                  {node.emoji}
                </div>
                {/* Label below satellite */}
                <span style={{
                  fontFamily:  "'Inter', sans-serif",
                  fontSize:    '9px', fontWeight: 600,
                  color:       '#9CA3AF',
                  whiteSpace:  'nowrap',
                  marginTop:   '4px',
                  textAlign:   'center',
                  lineHeight:  1.2,
                  maxWidth:    '60px',
                }}>
                  {node.label}
                </span>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </motion.div>
  );
}

/* ─── Right column: VY + L9 dual box graphic ────────────── */
function RightGraphic() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="wd-founder-orbits"
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
    >
      <div className="wd-founder-boxes" style={{
        display: 'flex', flexDirection: 'row', gap: '0px',
        maxWidth: '400px', width: '100%', position: 'relative',
      }}>
        {/* Left box — VY */}
        <div className="wd-founder-box-left" style={{
          flex: 1, background: '#FFFFFF', border: '1px solid #eee',
          borderRadius: '16px 0 0 16px', padding: '32px 28px',
          textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center',
          transition: 'transform 0.4s ease',
        }}>
          <span style={{ fontSize: '40px', lineHeight: 1 }}>👤</span>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: '14px',
            fontWeight: 700, letterSpacing: '2px', color: '#333', marginTop: '8px',
          }}>VY</span>
          {['Váš podnik', 'Vaše vize', 'Vaši zákazníci'].map((tag) => (
            <span key={tag} style={{
              background: '#f5f5f5', borderRadius: '100px', padding: '4px 12px',
              fontSize: '11px', color: '#666', marginTop: '6px',
              fontFamily: "'Inter', sans-serif",
            }}>{tag}</span>
          ))}
        </div>

        {/* Orange connector circle */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '36px', height: '36px', borderRadius: '50%',
          background: '#FF6B00', zIndex: 2,
          boxShadow: '0 2px 12px rgba(255,107,0,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ color: '#FFFFFF', fontSize: '16px' }}>🤝</span>
        </div>

        {/* Right box — L9 */}
        <div className="wd-founder-box-right" style={{
          flex: 1, background: '#1a1a1a', border: '1px solid #333',
          borderRadius: '0 16px 16px 0', padding: '32px 28px',
          textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center',
          transition: 'transform 0.4s ease',
        }}>
          <img src="/bile logo bez pozadi.png" alt="L9" style={{ width: '40px', height: 'auto' }} />
          <span style={{
            fontFamily: "'JetBrains Mono', monospace", fontSize: '14px',
            fontWeight: 700, letterSpacing: '2px', color: '#FFFFFF', marginTop: '8px',
          }}>L9</span>
          {['AI & kód', 'Design', 'Strategie'].map((tag) => (
            <span key={tag} style={{
              background: 'rgba(255,255,255,0.08)', borderRadius: '100px', padding: '4px 12px',
              fontSize: '11px', color: 'rgba(255,255,255,0.6)', marginTop: '6px',
              fontFamily: "'Inter', sans-serif",
            }}>{tag}</span>
          ))}
        </div>
      </div>

      {/* Caption */}
      <span style={{
        fontFamily: "'JetBrains Mono', monospace", fontSize: '11px',
        color: '#999', marginTop: '16px', letterSpacing: '1px',
      }}>
        Spojení které funguje
      </span>
    </motion.div>
  );
}

export default function WDFounder() {
  return (
    <section style={{
      backgroundColor: '#FAFAFA',
      borderTop: '1px solid rgba(0,0,0,0.06)',
      borderBottom: '1px solid rgba(0,0,0,0.06)',
      padding: 'clamp(72px, 10vw, 120px) 0',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 clamp(20px, 5vw, 56px)',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'clamp(40px, 6vw, 80px)',
        alignItems: 'center',
      }}
        className="wd-founder-grid"
      >

        {/* ── Left: Text ── */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="wd-founder-text"
        >
          {/* Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '20px',
          }}>
            <span style={{
              width: '6px', height: '6px',
              borderRadius: '50%',
              background: '#FF6B00',
              flexShrink: 0,
            }} />
            <span style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: '#FF6B00',
            }}>
              Slovo zakladatele
            </span>
          </div>

          {/* Heading */}
          <h2 style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(32px, 4vw, 52px)',
            letterSpacing: '-1.5px',
            lineHeight: 1.1,
            color: '#09090B',
            marginBottom: '28px',
          }}>
            Ahoj, jsem{' '}
            <span style={{
              backgroundImage: 'linear-gradient(135deg, #FF6B00, #FF8C00)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              [Tvé jméno].
            </span>
          </h2>

          {/* Story paragraphs */}
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(15px, 1.5vw, 17px)',
            color: '#374151',
            lineHeight: 1.75,
            marginBottom: '18px',
          }}>
            Založil jsem L9, protože mě upřímně štvalo, jak funguje tradiční tvorba webů.
            Zdlouhavé procesy, nesmyslné schůzky a přemrštěné ceny za něco, co by se dalo
            dělat mnohem efektivněji.
          </p>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(15px, 1.5vw, 17px)',
            color: '#374151',
            lineHeight: 1.75,
            marginBottom: '36px',
          }}>
            Proč platit agentuře 150 tisíc za web, kterej dostanou za 3 měsíce? My doručíme
            stejnou kvalitu za 14 dní od 25 000 Kč. Žádná magie — jen AI, čistý kód a nula
            zbytečností. Vy se staráte o zákazníky, my o to aby vás našli.
          </p>

          {/* Signature */}
          <div style={{
            paddingTop: '24px',
            borderTop: '1px solid rgba(0,0,0,0.08)',
          }}>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '17px',
              fontWeight: 700,
              color: '#09090B',
              marginBottom: '4px',
            }}>
              [Tvé jméno]
            </p>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '13px',
              color: '#9CA3AF',
              letterSpacing: '0.3px',
            }}>
              Zakladatel, L9 AI Studios
            </p>
          </div>
        </motion.div>

        {/* ── Right: VY + L9 graphic ── */}
        <RightGraphic />

      </div>

      <style>{`
        .wd-founder-boxes:hover .wd-founder-box-left {
          transform: translateX(-4px);
        }
        .wd-founder-boxes:hover .wd-founder-box-right {
          transform: translateX(4px);
        }
        @media (max-width: 768px) {
          .wd-founder-grid {
            grid-template-columns: 1fr !important;
          }
          .wd-founder-orbits {
            order: -1;
          }
        }
      `}</style>
    </section>
  );
}
