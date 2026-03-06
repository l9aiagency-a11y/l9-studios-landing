'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { PenLine, Mic, Video, Play, ArrowRight, ArrowDown } from 'lucide-react';

function Step({
  num, title, desc, icon: Icon, children, isActive, delay,
}: {
  num: string; title: string; desc: string; icon: React.ElementType; children: React.ReactNode;
  isActive: boolean; delay: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.4 });
  const active = isActive || inView;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: '#09090B',
        border: `1px solid ${active ? 'rgba(0,232,123,0.25)' : 'rgba(255,255,255,0.06)'}`,
        borderRadius: '16px',
        padding: '28px',
        position: 'relative',
        zIndex: 1,
        minHeight: '200px',
        opacity: active ? 1 : 0.55,
        boxShadow: active ? '0 0 30px rgba(0,232,123,0.06)' : 'none',
        transition: 'all 0.5s ease',
        overflow: 'hidden',
      }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(0,232,123,0.35)';
        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 0 40px rgba(0,232,123,0.1)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = active ? 'rgba(0,232,123,0.25)' : 'rgba(255,255,255,0.06)';
        (e.currentTarget as HTMLDivElement).style.boxShadow = active ? '0 0 30px rgba(0,232,123,0.06)' : 'none';
      }}
    >
      {/* Watermark step number */}
      <span style={{
        position: 'absolute',
        top: '-8px',
        right: '12px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '80px',
        fontWeight: 900,
        color: 'rgba(0,232,123,0.06)',
        lineHeight: 1,
        pointerEvents: 'none',
        userSelect: 'none',
      }}>
        {num}
      </span>

      {/* Icon + step number row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
        <div style={{
          width: '36px', height: '36px', borderRadius: '10px',
          background: active ? 'rgba(0,232,123,0.1)' : 'rgba(255,255,255,0.04)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.4s ease',
          flexShrink: 0,
        }}>
          <Icon size={18} color={active ? '#00E87B' : '#52525B'} style={{ transition: 'color 0.4s ease' }} />
        </div>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', fontWeight: 600, color: active ? '#00E87B' : '#52525B', transition: 'color 0.4s ease' }}>KROK {num}</span>
      </div>

      <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '20px', color: active ? '#FAFAFA' : '#71717A', marginBottom: '10px', transition: 'color 0.4s ease' }}>{title}</h3>
      <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '14px', color: '#71717A', lineHeight: 1.6, marginBottom: '20px' }}>{desc}</p>
      {children}
    </motion.div>
  );
}

/* Connector arrow between steps */
function Connector({ inView }: { inView: boolean }) {
  return (
    <>
      {/* Desktop: horizontal arrow */}
      <div className="cc-connector-desktop" style={{
        display: 'none', alignItems: 'center', justifyContent: 'center',
        alignSelf: 'center',
      }}>
        <motion.div
          animate={{ x: inView ? [0, 6, 0] : 0 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowRight size={24} color={inView ? '#00E87B' : 'rgba(255,255,255,0.15)'} style={{ transition: 'color 0.4s ease' }} />
        </motion.div>
      </div>
      {/* Mobile: vertical arrow */}
      <div className="cc-connector-mobile" style={{
        display: 'none', alignItems: 'center', justifyContent: 'center',
        padding: '8px 0',
      }}>
        <motion.div
          animate={{ y: inView ? [0, 4, 0] : 0 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={24} color={inView ? '#00E87B' : 'rgba(255,255,255,0.15)'} style={{ transition: 'color 0.4s ease' }} />
        </motion.div>
      </div>
    </>
  );
}

export default function CCHowItWorks() {
  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const ref3 = useRef(null);
  const inView1 = useInView(ref1, { once: false, amount: 0.5 });
  const inView2 = useInView(ref2, { once: false, amount: 0.5 });
  const inView3 = useInView(ref3, { once: false, amount: 0.5 });

  return (
    <section style={{ padding: '80px 24px', background: 'rgba(255,255,255,0.01)', position: 'relative' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase', color: '#71717A', textAlign: 'center', marginBottom: '16px' }}
        >
          Jak to funguje
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 'clamp(28px, 4vw, 40px)', color: '#FAFAFA', textAlign: 'center', marginBottom: '56px', letterSpacing: '-1px' }}
        >
          Od tématu k hotovému videu za 3 kroky
        </motion.h2>

        {/* Steps with connectors */}
        <div className="cc-steps-grid" style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr auto 1fr auto 1fr', gap: '0', alignItems: 'stretch' }}>

          {/* Step 1 */}
          <div ref={ref1}>
            <Step num="01" title="Zadejte téma" desc="AI vygeneruje 3 varianty scénáře na míru vašemu brandu a cílové skupině." icon={PenLine} isActive={inView1} delay={0.1}>
              <div style={{ padding: '12px 14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '10px' }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', color: '#A1A1AA' }}>5 mýtů o kvalitní kávě</span>
                <span style={{ borderRight: '2px solid #00E87B', height: '16px', display: 'inline-block', animation: 'cc-blink 1s step-end infinite' }} />
              </div>
              <span style={{ display: 'inline-block', padding: '3px 10px', background: '#18181B', borderRadius: '6px', fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#71717A', border: '1px solid rgba(255,255,255,0.04)' }}>GPT-4o</span>
            </Step>
          </div>

          <Connector inView={inView1} />

          {/* Step 2 */}
          <div ref={ref2}>
            <Step num="02" title="Vyberte variantu" desc="Zvolte scénář, styl avataru a tón hlasu. Nebo nechte AI rozhodnout." icon={Mic} isActive={inView2} delay={0.2}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '12px' }}>
                {['Edukativní a klidný', 'Energický a přímý', 'Storytelling formát'].map((v, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: '10px',
                    padding: '9px 12px', borderRadius: '8px',
                    background: i === 1 ? 'rgba(0,232,123,0.05)' : 'rgba(255,255,255,0.02)',
                    border: `1px solid ${i === 1 ? 'rgba(0,232,123,0.3)' : 'rgba(255,255,255,0.04)'}`,
                    fontFamily: "'Outfit', sans-serif", fontSize: '13px',
                    color: i === 1 ? '#00E87B' : '#71717A',
                  }}>
                    <div style={{
                      width: '14px', height: '14px', borderRadius: '50%', flexShrink: 0,
                      border: `2px solid ${i === 1 ? '#00E87B' : 'rgba(255,255,255,0.15)'}`,
                      background: i === 1 ? '#00E87B' : 'transparent',
                      boxShadow: i === 1 ? 'inset 0 0 0 2px #09090B' : 'none',
                    }} />
                    {v}
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {['🎭 Avatar', '🎤 Hlas'].map(tag => (
                  <span key={tag} style={{ padding: '3px 10px', background: '#18181B', borderRadius: '6px', fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#71717A', border: '1px solid rgba(255,255,255,0.04)' }}>{tag}</span>
                ))}
              </div>
            </Step>
          </div>

          <Connector inView={inView2} />

          {/* Step 3 */}
          <div ref={ref3}>
            <Step num="03" title="Schvalte a publikujte" desc="Hotové video s avatarem, hlasem a titulky. Jedním klikem na IG, TikTok nebo YouTube." icon={Video} isActive={inView3} delay={0.3}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{
                  width: '80px', flexShrink: 0, aspectRatio: '9/14',
                  background: 'linear-gradient(145deg, #0a1a10 0%, #091510 50%, #0a0f0a 100%)',
                  borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '6px',
                }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#00E87B', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(0,232,123,0.4)' }}>
                    <Play size={12} fill="#09090B" color="#09090B" />
                  </div>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', color: '#00E87B', letterSpacing: '0.5px' }}>READY • 0:58</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingTop: '4px' }}>
                  {[
                    { label: 'IG Reels', color: '#E1306C', bg: 'rgba(225,48,108,0.12)' },
                    { label: 'TikTok', color: '#A1A1AA', bg: 'rgba(255,255,255,0.06)' },
                    { label: 'YT Shorts', color: '#FF4444', bg: 'rgba(255,0,0,0.1)' },
                  ].map(b => (
                    <span key={b.label} style={{ padding: '3px 10px', borderRadius: '6px', background: b.bg, fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: b.color, border: `1px solid ${b.color}22`, display: 'inline-block' }}>{b.label}</span>
                  ))}
                </div>
              </div>
            </Step>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .cc-connector-desktop { display: flex !important; }
          .cc-connector-mobile { display: none !important; }
        }
        @media (max-width: 899px) {
          .cc-steps-grid {
            grid-template-columns: 1fr !important;
            gap: 0 !important;
          }
          .cc-connector-desktop { display: none !important; }
          .cc-connector-mobile { display: flex !important; }
        }
        @keyframes cc-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}
