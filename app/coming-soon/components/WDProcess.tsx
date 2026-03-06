'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

/* ════════════════════════════════════════════
   STEP DATA
════════════════════════════════════════════ */
const STEPS = [
  {
    num: '01',
    badge: 'Den 1',
    emoji: '📞',
    title: 'Bezplatná konzultace',
    desc: 'Zavoláme si na 20 minut. Zjistíme co potřebujete, jaký máte rozpočet a jaké jsou vaše cíle. Žádný prodejní tlak.',
    accent: '#FF6B00',
  },
  {
    num: '02',
    badge: 'Den 2–4',
    emoji: '🎨',
    title: 'Návrh designu',
    desc: 'AI vygeneruje návrh na míru vašemu oboru. Vy schválíte směr nebo řeknete co změnit. Bez příplatku.',
    accent: '#FF7A00',
  },
  {
    num: '03',
    badge: 'Den 5–10',
    emoji: '⚙️',
    title: 'Vývoj a obsah',
    desc: 'Texty, fotky, SEO — vše připravíme za vás. Vy jen schvalujete. Průběžně vidíte postup na testovací URL.',
    accent: '#FF9500',
  },
  {
    num: '04',
    badge: 'Den 11–14',
    emoji: '🚀',
    title: 'Spuštění',
    desc: 'Finální revize, nasazení na vaši doménu, napojení Analytics. Web je živý a začíná pracovat pro vás.',
    accent: '#2ed573',
    isFinal: true,
  },
];

/* ════════════════════════════════════════════
   HELPERS
════════════════════════════════════════════ */
function useCountUp(target: number, active: boolean, delay = 0.6, duration = 1.6) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf: number;
    const origin = performance.now() + delay * 1000;
    const end = origin + duration * 1000;
    const tick = (now: number) => {
      if (now < origin) { raf = requestAnimationFrame(tick); return; }
      const t = Math.min((now - origin) / (duration * 1000), 1);
      setVal(Math.round((1 - Math.pow(1 - t, 3)) * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, delay, duration]);
  return val;
}

const fadeUp = (delay: number, x = 0, y = 10) => ({
  initial: { opacity: 0, y, x },
  animate: { opacity: 1, y: 0, x: 0 },
  transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] },
});

/* ════════════════════════════════════════════
   MOCKUP 1 — Calendar booking confirmation
════════════════════════════════════════════ */
function MockupChat({ inView }: { inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 32 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="hidden md:flex justify-start"
    >
      {/* Floating loop wrapper */}
      <motion.div
        animate={inView ? { y: [0, -8, 0] } : {}}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        whileHover={{ y: -4, transition: { duration: 0.3 } }}
        style={{ cursor: 'default' }}
      >
        <div style={{ transform: 'rotate(2deg)' }}>
          <div style={{
            width: 300,
            background: '#FFFFFF',
            borderRadius: 18,
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(0,0,0,0.13)',
            border: '1px solid #E5E7EB',
            fontFamily: "'Inter', sans-serif",
          }}>
            {/* Header */}
            <div style={{
              background: 'linear-gradient(135deg, #FF6B00, #FF8C00)',
              padding: '14px 16px',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <div style={{
                width: 34, height: 34, borderRadius: 9,
                background: 'rgba(255,255,255,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 800, color: '#fff', flexShrink: 0,
              }}>L9</div>
              <div>
                <p style={{ fontSize: 12, fontWeight: 700, color: '#fff', margin: 0 }}>L9 AI Studios</p>
                <p style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.75)', margin: 0 }}>Rezervace konzultace</p>
              </div>
              <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff', opacity: 0.9 }} />
                <span style={{ fontSize: 9, fontWeight: 700, color: '#fff', background: 'rgba(255,255,255,0.2)', padding: '2px 7px', borderRadius: 100 }}>ŽIVĚ</span>
              </div>
            </div>

            {/* Confirmation */}
            <div style={{ padding: '18px 18px 0', textAlign: 'center' }}>
              {/* Entrance pop → then inner pulse loop */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.75, ease: [0.34, 1.56, 0.64, 1] }}
                style={{
                  width: 50, height: 50, borderRadius: '50%',
                  background: '#DCFCE7',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 10px',
                }}
              >
                <motion.div
                  animate={inView ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 1.3 }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12l5 5 9-10" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.div>
              </motion.div>
              <motion.p {...fadeUp(0.95)} animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                style={{ fontSize: 15, fontWeight: 800, color: '#09090B', margin: '0 0 2px', letterSpacing: '-0.3px' }}
              >Konzultace potvrzena!</motion.p>
              <motion.p {...fadeUp(1.05)} animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                style={{ fontSize: 11, color: '#9CA3AF', margin: 0 }}
              >Potvrzení odesláno na váš email</motion.p>
            </div>

            {/* Date card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                margin: '14px 14px 0',
                background: '#F9FAFB',
                borderRadius: 12, border: '1px solid #F0F0F0',
                padding: '11px 13px',
                display: 'flex', gap: 12, alignItems: 'center',
              }}
            >
              <div style={{
                width: 46, height: 46, borderRadius: 10, flexShrink: 0,
                background: 'linear-gradient(135deg, #FF6B00, #FF8C00)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontSize: 7, fontWeight: 700, color: 'rgba(255,255,255,0.85)', letterSpacing: 1 }}>ÚT</span>
                <span style={{ fontSize: 19, fontWeight: 800, color: '#fff', lineHeight: 1 }}>4</span>
              </div>
              <div>
                <p style={{ fontSize: 12, fontWeight: 700, color: '#09090B', margin: '0 0 2px' }}>Úterý, 4. března 2026</p>
                <p style={{ fontSize: 11, color: '#6B7280', margin: '0 0 4px' }}>10:00 – 10:20 · 20 minut</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22C55E', flexShrink: 0 }} />
                  <span style={{ fontSize: 10, color: '#22C55E', fontWeight: 600 }}>Google Meet</span>
                </div>
              </div>
            </motion.div>

            {/* Participants */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: 1.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ margin: '12px 14px 0', display: 'flex', gap: 8, alignItems: 'center' }}
            >
              <div style={{ display: 'flex' }}>
                {[
                  { label: 'L9', bg: 'linear-gradient(135deg,#FF6B00,#FFAA00)', color: '#fff' },
                  { label: 'VY', bg: '#E5E7EB', color: '#6B7280' },
                ].map((a, i) => (
                  <div key={i} style={{
                    width: 28, height: 28, borderRadius: '50%',
                    background: a.bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 9, fontWeight: 800, color: a.color,
                    border: '2px solid #fff',
                    marginLeft: i > 0 ? -8 : 0,
                  }}>{a.label}</div>
                ))}
              </div>
              <p style={{ fontSize: 10, color: '#6B7280', margin: 0 }}>Jan Novák + L9 konzultant</p>
            </motion.div>

            {/* CTA button with shimmer sweep */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.45, delay: 1.8, ease: [0.34, 1.2, 0.64, 1] }}
              style={{ padding: '14px 14px 16px' }}
            >
              <div style={{
                background: 'linear-gradient(135deg, #FF6B00, #FF8C00)',
                borderRadius: 10, padding: '10px',
                textAlign: 'center', fontSize: 11, fontWeight: 700, color: '#fff',
                position: 'relative', overflow: 'hidden',
              }}>
                📅 Přidat do kalendáře
                <motion.div
                  animate={inView ? { x: ['-150%', '250%'] } : {}}
                  transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.6, ease: 'easeInOut', delay: 2.2 }}
                  style={{
                    position: 'absolute', top: 0, bottom: 0, left: 0, width: '40%',
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)',
                    pointerEvents: 'none',
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ════════════════════════════════════════════
   MOCKUP 2 — Design system card (Figma review)
════════════════════════════════════════════ */
function MockupBrowser({ inView }: { inView: boolean }) {
  const [swatchCycle, setSwatchCycle] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => setSwatchCycle(c => c + 1), 5000);
    return () => clearInterval(t);
  }, [inView]);

  const swatches = [
    { hex: '#2D1B00', label: 'Tmavá' },
    { hex: '#8B4513', label: 'Dřevo' },
    { hex: '#D4956A', label: 'Světlá' },
    { hex: '#F5ECD7', label: 'Krém' },
    { hex: '#FFFFFF', label: 'Bílá', border: true },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -32 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="hidden md:flex justify-end"
    >
      {/* Floating loop wrapper */}
      <motion.div
        animate={inView ? { y: [0, -6, 0] } : {}}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        whileHover={{ y: -4, transition: { duration: 0.3 } }}
        style={{ cursor: 'default' }}
      >
        <div style={{ transform: 'rotate(-2deg)' }}>
          <div style={{
            width: 300,
            background: '#FAFAFA',
            borderRadius: 16,
            overflow: 'hidden',
            boxShadow: '0 16px 48px rgba(0,0,0,0.12)',
            border: '1px solid #E5E7EB',
            fontFamily: "'Inter', sans-serif",
          }}>
            {/* Title bar */}
            <div style={{
              background: '#FFFFFF',
              padding: '10px 14px',
              borderBottom: '1px solid #F0F0F0',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ display: 'flex', gap: 4 }}>
                  {['#EF4444','#EAB308','#22C55E'].map(c => (
                    <div key={c} style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />
                  ))}
                </div>
                <span style={{ fontSize: 10, color: '#9CA3AF', fontWeight: 500 }}>Truhlářství Novák — design.figma</span>
              </div>
              <span style={{
                fontSize: 9, fontWeight: 800, color: '#FF6B00',
                background: '#FFF3E8', padding: '2px 8px', borderRadius: 100,
                border: '1px solid rgba(255,107,0,0.2)',
              }}>Návrh #1</span>
            </div>

            <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: 10 }}>

              {/* Color palette — swatches cycle with key trick */}
              <div>
                <p style={{ fontSize: 9, fontWeight: 700, color: '#9CA3AF', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 6px' }}>
                  Barevná paleta
                </p>
                <div style={{ display: 'flex', gap: 5 }}>
                  {swatches.map((c, i) => (
                    <motion.div
                      key={`${c.hex}-${swatchCycle}`}
                      initial={{ opacity: swatchCycle === 0 ? 0 : 0.2, y: swatchCycle === 0 ? 12 : 0 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{
                        opacity: { duration: swatchCycle === 0 ? 0.35 : 0.5, delay: swatchCycle === 0 ? 0.6 + i * 0.1 : i * 0.3, ease: [0.22, 1, 0.36, 1] },
                        y: { duration: 0.35, delay: swatchCycle === 0 ? 0.6 + i * 0.1 : 0, ease: [0.22, 1, 0.36, 1] },
                      }}
                      style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}
                    >
                      <div style={{
                        width: '100%', height: 28, borderRadius: 6,
                        background: c.hex,
                        border: (c as { border?: boolean }).border ? '1px solid #E5E7EB' : 'none',
                      }} />
                      <span style={{ fontSize: 7.5, color: '#9CA3AF', fontWeight: 500 }}>{c.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Typography */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
                style={{ background: '#FFFFFF', borderRadius: 8, padding: '8px 10px', border: '1px solid #F0F0F0' }}
              >
                <p style={{ fontSize: 9, fontWeight: 700, color: '#9CA3AF', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 6px' }}>
                  Typografie
                </p>
                <p style={{ fontSize: 15, fontWeight: 800, color: '#2D1B00', margin: '0 0 2px', letterSpacing: '-0.3px', lineHeight: 1.1 }}>
                  Truhlářství Novák
                </p>
                <p style={{ fontSize: 10, color: '#8B4513', margin: '0 0 4px', fontWeight: 600 }}>
                  Zakázkový nábytek z masivu
                </p>
                <p style={{ fontSize: 9, color: '#9CA3AF', margin: 0, lineHeight: 1.5 }}>
                  Více než 20 let zkušeností...
                </p>
              </motion.div>

              {/* Mini page preview */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 1.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ background: '#FFFFFF', borderRadius: 8, overflow: 'hidden', border: '1px solid #F0F0F0' }}
              >
                <div style={{
                  background: '#2D1B00', height: 18,
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 8px',
                }}>
                  <div style={{ width: 20, height: 5, borderRadius: 2, background: 'rgba(255,255,255,0.6)' }} />
                  <div style={{ display: 'flex', gap: 3 }}>
                    {[24,18,20].map((w,i) => <div key={i} style={{ width: w, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.3)' }} />)}
                  </div>
                </div>
                <div style={{
                  background: 'linear-gradient(135deg,#F5ECD7,#D4956A22)',
                  height: 42, display: 'flex', flexDirection: 'column',
                  justifyContent: 'center', padding: '0 8px', gap: 3,
                }}>
                  <div style={{ width: 90, height: 6, borderRadius: 2, background: '#2D1B00', opacity: 0.7 }} />
                  <div style={{ width: 60, height: 4, borderRadius: 2, background: '#8B4513', opacity: 0.5 }} />
                  <div style={{ width: 40, height: 12, borderRadius: 4, background: '#8B4513', marginTop: 2, opacity: 0.85 }} />
                </div>
              </motion.div>

              {/* Approve button — gentle pulse loop */}
              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.45, delay: 1.9, ease: [0.34, 1.4, 0.64, 1] }}
              >
                <motion.div
                  animate={inView ? { scale: [1, 1.03, 1] } : {}}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 2.5 }}
                  style={{
                    background: '#22C55E', borderRadius: 8,
                    padding: '8px', textAlign: 'center',
                    fontSize: 10, fontWeight: 700, color: '#fff',
                  }}
                >
                  ✓ Schválit návrh a pokračovat
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ════════════════════════════════════════════
   MOCKUP 3 — VS Code editor
════════════════════════════════════════════ */
function MockupCode({ inView }: { inView: boolean }) {
  const [codeCycle, setCodeCycle] = useState(0);
  const [termPct, setTermPct] = useState(0);
  const [compiled, setCompiled] = useState(false);

  // Re-trigger typewriter every 8s
  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => setCodeCycle(c => c + 1), 8000);
    return () => clearInterval(t);
  }, [inView]);

  // Looping terminal progress animation
  useEffect(() => {
    if (!inView) return;
    const CYCLE = 5000;
    const start = performance.now() + 1500; // 1.5s initial delay
    const tick = () => {
      const elapsed = performance.now() - start;
      if (elapsed < 0) { setTermPct(0); return; }
      const p = (elapsed % CYCLE) / CYCLE;
      if (p < 0.5) {
        setTermPct(Math.round((p / 0.5) * 73));
        setCompiled(false);
      } else if (p < 0.8) {
        setTermPct(Math.round(73 + ((p - 0.5) / 0.3) * 27));
        setCompiled(false);
      } else {
        setTermPct(100);
        setCompiled(true);
      }
    };
    const t = setInterval(tick, 80);
    return () => clearInterval(t);
  }, [inView]);

  const fileTree = [
    { icon: '📁', name: 'app/', indent: 0 },
    { icon: '📄', name: 'page.tsx', indent: 1 },
    { icon: '📁', name: 'components/', indent: 1 },
    { icon: '📄', name: 'Hero.tsx', indent: 2, active: true },
    { icon: '📄', name: 'About.tsx', indent: 2, dim: true },
    { icon: '📄', name: 'Contact.tsx', indent: 2, dim: true },
    { icon: '📁', name: 'public/', indent: 0, dim: true },
  ];

  const codeLines = [
    [{ t: 'export ', c: '#C084FC' }, { t: 'default ', c: '#C084FC' }, { t: 'function ', c: '#60A5FA' }, { t: 'Hero', c: '#FDE68A' }, { t: '() {', c: '#9CA3AF' }],
    [{ t: '  const ', c: '#C084FC' }, { t: 'title ', c: '#86EFAC' }, { t: '= ', c: '#9CA3AF' }, { t: '"Zakázkový nábytek"', c: '#FCA5A5' }],
    [{ t: '  return ', c: '#C084FC' }, { t: '(', c: '#9CA3AF' }],
    [{ t: '    <', c: '#9CA3AF' }, { t: 'section ', c: '#F87171' }, { t: 'className', c: '#86EFAC' }, { t: '=', c: '#9CA3AF' }, { t: '"hero"', c: '#FCA5A5' }, { t: '>', c: '#9CA3AF' }],
    [{ t: '      <h1>{', c: '#9CA3AF' }, { t: 'title', c: '#86EFAC' }, { t: '}</h1>', c: '#9CA3AF' }],
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 32 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="hidden md:flex justify-start"
    >
      {/* Floating loop wrapper */}
      <motion.div
        animate={inView ? { y: [0, -7, 0] } : {}}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        whileHover={{ y: -4, transition: { duration: 0.3 } }}
        style={{ cursor: 'default' }}
      >
        <div style={{ transform: 'rotate(1deg)' }}>
          <div style={{
            width: 300,
            background: '#1E1E2E',
            borderRadius: 14,
            overflow: 'hidden',
            boxShadow: '0 16px 48px rgba(0,0,0,0.22)',
            fontFamily: "'JetBrains Mono', monospace",
          }}>
            {/* Title bar */}
            <div style={{
              background: '#181825',
              padding: '8px 10px',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              {['#EF4444','#EAB308','#22C55E'].map(c => (
                <div key={c} style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />
              ))}
              <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.25)', marginLeft: 6, fontFamily: "'Inter', sans-serif" }}>
                truhlari-novak/
              </span>
            </div>

            {/* Split: file tree + editor */}
            <div style={{ display: 'flex', height: 210 }}>
              {/* File tree — items stagger in from left */}
              <div style={{
                width: 88, borderRight: '1px solid rgba(255,255,255,0.05)',
                padding: '8px 6px', fontSize: 9.5, lineHeight: 1.9,
                flexShrink: 0,
              }}>
                {fileTree.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.5 + i * 0.08, ease: 'easeOut' }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 3,
                      paddingLeft: f.indent * 8,
                      color: (f as { active?: boolean }).active ? '#FDE68A' : (f as { dim?: boolean }).dim ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.5)',
                      background: (f as { active?: boolean }).active ? 'rgba(255,255,255,0.06)' : 'transparent',
                      borderRadius: 3,
                    }}
                  >
                    <span>{f.icon}</span>
                    <span>{f.name}</span>
                  </motion.div>
                ))}
              </div>

              {/* Code area — typewriter lines, loop on codeCycle */}
              <div style={{ flex: 1, padding: '8px 10px', fontSize: 10, lineHeight: 1.85, overflow: 'hidden' }}>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.65 }}
                  style={{
                    fontSize: 9, color: '#A78BFA', marginBottom: 6,
                    background: 'rgba(167,139,250,0.08)',
                    display: 'inline-block', padding: '1px 8px', borderRadius: 3,
                  }}
                >Hero.tsx</motion.div>
                {codeLines.map((line, i) => (
                  <div key={i} style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
                    <motion.div
                      key={`code-${i}-${codeCycle}`}
                      initial={{ width: '0%' }}
                      animate={inView ? { width: '100%' } : { width: '0%' }}
                      transition={{
                        duration: 0.55,
                        delay: codeCycle === 0 ? 0.75 + i * 0.15 : i * 0.4,
                        ease: 'easeOut',
                      }}
                    >
                      {line.map((tok, j) => (
                        <span key={j} style={{ color: tok.c }}>{tok.t}</span>
                      ))}
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>

            {/* Terminal — looping progress */}
            <div style={{
              borderTop: '1px solid rgba(255,255,255,0.06)',
              padding: '7px 10px',
              background: '#13131F',
              fontFamily: "'JetBrains Mono', monospace",
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.25)' }}>TERMINÁL</span>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#22C55E' }} />
              </div>
              <motion.p
                animate={{ opacity: compiled ? 1 : 0 }}
                transition={{ duration: 0.4 }}
                style={{ fontSize: 9.5, color: '#86EFAC', margin: '0 0 2px' }}
              >
                ✓ Compiled successfully in 834ms
              </motion.p>
              <p style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.35)', margin: 0 }}>
                ▶ AI generuje texty stránek... {termPct}%
              </p>
              <div style={{ height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2, marginTop: 5, overflow: 'hidden' }}>
                <motion.div
                  animate={{ width: `${termPct}%` }}
                  transition={{ duration: 0.1, ease: 'linear' }}
                  style={{ height: '100%', background: 'linear-gradient(90deg,#FB923C,#FDE68A)', borderRadius: 2 }}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ════════════════════════════════════════════
   MOCKUP 4 — Google Analytics launch day
════════════════════════════════════════════ */
function MockupLive({ inView }: { inView: boolean }) {
  const visitors = useCountUp(247, inView, 0.65, 1.6);

  const sources = [
    { icon: '🔍', label: 'Google / Organic', value: 118, pct: 48, color: '#4285F4', delay: 1.3 },
    { icon: '📘', label: 'Facebook', value: 67, pct: 27, color: '#1877F2', delay: 1.55 },
    { icon: '📧', label: 'Email kampaň', value: 43, pct: 17, color: '#FF6B00', delay: 1.8 },
    { icon: '🔗', label: 'Přímá návštěva', value: 19, pct: 8, color: '#22C55E', delay: 2.0 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -32 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="hidden md:flex justify-end"
    >
      {/* Floating loop wrapper */}
      <motion.div
        animate={inView ? { y: [0, -6, 0] } : {}}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        whileHover={{ y: -4, transition: { duration: 0.3 } }}
        style={{ cursor: 'default' }}
      >
        <div style={{ transform: 'rotate(-1deg)' }}>
          <div style={{
            width: 300,
            background: '#FFFFFF',
            borderRadius: 14,
            border: '1px solid #E5E7EB',
            overflow: 'hidden',
            boxShadow: '0 16px 48px rgba(0,0,0,0.10)',
            fontFamily: "'Inter', sans-serif",
          }}>
            {/* Header */}
            <div style={{
              padding: '10px 14px 9px',
              borderBottom: '1px solid #F3F4F6',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div>
                <p style={{ fontSize: 10, fontWeight: 700, color: '#09090B', margin: '0 0 1px' }}>
                  truhlářství-novak.cz
                </p>
                <p style={{ fontSize: 9, color: '#9CA3AF', margin: 0 }}>Spuštěno dnes v 09:14</p>
              </div>
              {/* ŽIVĚ badge — pulsing opacity */}
              <motion.span
                animate={inView ? { opacity: [0.5, 1, 0.5] } : {}}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  fontSize: 9, fontWeight: 800, color: '#22C55E',
                  background: '#DCFCE7', padding: '2px 7px', borderRadius: 100, letterSpacing: '0.06em',
                  display: 'inline-block',
                }}
              >ŽIVĚ</motion.span>
            </div>

            {/* Visitor counter — count-up */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.55 }}
              style={{
                padding: '12px 14px 10px',
                borderBottom: '1px solid #F3F4F6',
                display: 'flex', alignItems: 'flex-end', gap: 10,
              }}
            >
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 9, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 3px' }}>
                  Návštěvy dnes
                </p>
                <p style={{ fontSize: 28, fontWeight: 800, color: '#09090B', margin: 0, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
                  {visitors}
                </p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 2.3, duration: 0.4 }}
                  style={{ fontSize: 10, color: '#22C55E', fontWeight: 700, margin: '3px 0 0' }}
                >↑ +34 % oproti průměru</motion.p>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 1.1, ease: [0.34, 1.56, 0.64, 1] }}
                style={{ textAlign: 'right' }}
              >
                <p style={{ fontSize: 9, color: '#9CA3AF', margin: '0 0 3px' }}>Právě online</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22C55E', flexShrink: 0 }} />
                  <span style={{ fontSize: 16, fontWeight: 800, color: '#22C55E' }}>7</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Traffic sources — bars fill sequentially */}
            <div style={{ padding: '10px 14px 14px' }}>
              <motion.p
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 1.2, duration: 0.3 }}
                style={{ fontSize: 9, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 9px' }}
              >
                Zdroje návštěvnosti
              </motion.p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {sources.map((s) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, x: -8 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.35, delay: s.delay, ease: 'easeOut' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                      <span style={{ fontSize: 9.5, color: '#374151' }}>{s.icon} {s.label}</span>
                      <span style={{ fontSize: 9.5, fontWeight: 700, color: '#374151' }}>{s.value}</span>
                    </div>
                    <div style={{ height: 4, background: '#F3F4F6', borderRadius: 2, overflow: 'hidden' }}>
                      <motion.div
                        initial={{ width: '0%' }}
                        animate={inView ? { width: `${s.pct}%` } : {}}
                        transition={{ duration: 0.8, delay: s.delay + 0.1, ease: 'easeOut' }}
                        style={{ height: '100%', background: s.color, borderRadius: 2 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ════════════════════════════════════════════
   STEP CARD
════════════════════════════════════════════ */
function StepCard({ step, align }: { step: typeof STEPS[0]; align: 'left' | 'right' }) {
  const isFinal = 'isFinal' in step && (step as any).isFinal;
  return (
    <motion.div
      whileHover={{ y: -5, boxShadow: '0 16px 48px rgba(0,0,0,0.10)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '24px',
        border: isFinal ? '2px solid rgba(46,213,115,0.3)' : '1px solid rgba(0,0,0,0.07)',
        padding: '28px 30px',
        boxShadow: isFinal ? '0 4px 20px rgba(46,213,115,0.12)' : '0 2px 12px rgba(0,0,0,0.06)',
        minHeight: '170px',
        textAlign: align,
        cursor: 'default',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px', justifyContent: align === 'right' ? 'flex-end' : 'flex-start' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center',
          padding: '4px 12px', borderRadius: '100px',
          backgroundColor: isFinal ? '#E8FFF0' : '#FFF3E8',
          color: isFinal ? '#2ed573' : '#FF6B00',
          fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 600,
        }}>
          {step.badge}
        </div>
        {isFinal && (
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '4px',
            padding: '3px 10px', borderRadius: '100px',
            backgroundColor: '#2ed573', color: '#FFFFFF',
            fontFamily: "'Inter', sans-serif", fontSize: '10px', fontWeight: 700,
            letterSpacing: '0.05em',
          }}>
            🎉 HOTOVO
          </div>
        )}
      </div>
      <h3 style={{
        fontFamily: "'Inter', sans-serif", fontSize: '20px', fontWeight: 800,
        color: '#09090B', letterSpacing: '-0.4px', margin: '0 0 10px', lineHeight: 1.2,
      }}>
        {step.emoji} {step.title}
      </h3>
      <p style={{
        fontFamily: "'Inter', sans-serif", fontSize: '14px',
        color: '#6B7280', lineHeight: 1.7, margin: 0,
      }}>
        {step.desc}
      </p>
    </motion.div>
  );
}

/* ════════════════════════════════════════════
   SECTION
════════════════════════════════════════════ */
const MOCKUPS = [MockupChat, MockupBrowser, MockupCode, MockupLive];

export default function WDProcess() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.06 });

  return (
    <section id="proces" ref={ref} style={{ padding: '80px 24px 80px', backgroundColor: '#FAFAFA' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginBottom: '72px' }}
        >
          <p style={{
            fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 700,
            letterSpacing: '2.5px', textTransform: 'uppercase', color: '#FF6B00', marginBottom: '16px',
          }}>
            JAK TO FUNGUJE
          </p>
          <h2 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(32px, 4.5vw, 54px)',
            fontWeight: 800, color: '#09090B',
            lineHeight: 1.05, letterSpacing: '-1.5px', margin: '0 0 20px',
          }}>
            Od prvního hovoru k hotovému webu
            <br />
            <span style={{
              background: 'linear-gradient(90deg, #FF6B00, #FFAA00)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              za 14 dní.
            </span>
          </h2>
          <p style={{
            fontFamily: "'Inter', sans-serif", fontSize: '17px', color: '#6B7280',
            lineHeight: 1.65, margin: '0 auto', maxWidth: '520px',
          }}>
            Žádné zbytečné schůzky, žádné nekonečné emaily.{' '}
            Jednoduchý proces se 4 jasnými kroky.
          </p>
        </motion.div>

        {/* ── Desktop: alternating timeline with mockups ── */}
        <div className="wd-proc-desktop">
          <div style={{ position: 'relative' }}>

            {/* Dashed background track */}
            <div style={{
              position: 'absolute', left: '50%', top: '32px', bottom: '32px',
              width: '2px', transform: 'translateX(-50%)',
              backgroundImage: 'repeating-linear-gradient(to bottom, rgba(255,107,0,0.3) 0px, rgba(255,107,0,0.3) 8px, transparent 8px, transparent 18px)',
            }} />

            {/* Animated fill */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute', left: '50%', top: '32px', bottom: '32px',
                width: '2px', transform: 'translateX(-50%)',
                background: 'linear-gradient(180deg, #FF6B00, #FFAA00)',
                transformOrigin: 'top', opacity: 0.7,
              }}
            />

            {STEPS.map((step, i) => {
              const isLeft = i % 2 === 0;
              const MockupComp = MOCKUPS[i];

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.55, delay: 0.3 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 88px 1fr',
                    gap: '24px',
                    alignItems: 'center',
                    marginBottom: i < STEPS.length - 1 ? '48px' : '0',
                    position: 'relative', zIndex: 1,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                    {isLeft ? <StepCard step={step} align="right" /> : <MockupComp inView={inView} />}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <motion.div
                      whileHover={{ scale: 1.12, boxShadow: `0 8px 28px ${step.accent}66` }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      style={{
                        width: '64px', height: '64px', borderRadius: '50%',
                        backgroundColor: step.accent,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '18px', fontWeight: 800, color: '#FFFFFF',
                        boxShadow: `0 4px 20px ${step.accent}55`,
                        flexShrink: 0, position: 'relative', zIndex: 2,
                        outline: '5px solid #FAFAFA', cursor: 'default',
                      }}
                    >
                      {step.num}
                    </motion.div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center' }}>
                    {isLeft ? <MockupComp inView={inView} /> : <StepCard step={step} align="left" />}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Mobile: vertical timeline (no mockups) ── */}
        <div className="wd-proc-mobile" style={{ display: 'none', flexDirection: 'column', position: 'relative' }}>
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute', left: '31px', top: '32px', bottom: '32px',
              width: '2px', background: 'linear-gradient(180deg, #FF6B00, #FFAA00)',
              borderRadius: '2px', transformOrigin: 'top', opacity: 0.55,
            }}
          />
          {STEPS.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.16, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'flex', gap: '20px',
                paddingBottom: i < STEPS.length - 1 ? '28px' : '0',
                position: 'relative',
              }}
            >
              <div style={{ flexShrink: 0, paddingTop: '4px' }}>
                <div style={{
                  width: '62px', height: '62px', borderRadius: '50%',
                  backgroundColor: step.accent,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '16px', fontWeight: 800, color: '#FFFFFF',
                  boxShadow: `0 4px 16px ${step.accent}44`,
                  position: 'relative', zIndex: 2, outline: '4px solid #FAFAFA',
                }}>
                  {step.num}
                </div>
              </div>
              <div style={{
                flex: 1, backgroundColor: '#FFFFFF', borderRadius: '20px',
                border: ('isFinal' in step && (step as any).isFinal) ? '2px solid rgba(46,213,115,0.3)' : '1px solid rgba(0,0,0,0.07)',
                padding: '20px 22px',
                boxShadow: ('isFinal' in step && (step as any).isFinal) ? '0 4px 20px rgba(46,213,115,0.12)' : '0 2px 8px rgba(0,0,0,0.05)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center',
                    padding: '3px 10px', borderRadius: '100px',
                    backgroundColor: ('isFinal' in step && (step as any).isFinal) ? '#E8FFF0' : '#FFF3E8',
                    color: ('isFinal' in step && (step as any).isFinal) ? '#2ed573' : '#FF6B00',
                    fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 600,
                  }}>
                    {step.badge}
                  </div>
                  {('isFinal' in step && (step as any).isFinal) && (
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: '3px',
                      padding: '2px 8px', borderRadius: '100px',
                      backgroundColor: '#2ed573', color: '#FFFFFF',
                      fontFamily: "'Inter', sans-serif", fontSize: '9px', fontWeight: 700,
                      letterSpacing: '0.05em',
                    }}>
                      🎉 HOTOVO
                    </div>
                  )}
                </div>
                <h3 style={{
                  fontFamily: "'Inter', sans-serif", fontSize: '17px', fontWeight: 800,
                  color: '#09090B', letterSpacing: '-0.3px', lineHeight: 1.25, margin: '0 0 8px',
                }}>
                  {step.emoji} {step.title}
                </h3>
                <p style={{
                  fontFamily: "'Inter', sans-serif", fontSize: '14px',
                  color: '#6B7280', lineHeight: 1.65, margin: 0,
                }}>
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginTop: '72px' }}
        >
          <motion.a
            href="#kontakt"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' });
            }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '16px 36px', borderRadius: '100px',
              background: 'linear-gradient(135deg, #FF6B00, #FF8C00)',
              fontFamily: "'Inter', sans-serif",
              fontSize: '15px', fontWeight: 700, color: '#FFFFFF',
              textDecoration: 'none',
              boxShadow: '0 8px 28px rgba(255,107,0,0.45)',
              whiteSpace: 'nowrap' as const,
            }}
          >
            Začít konzultací zdarma
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.a>
        </motion.div>

      </div>

      <style>{`
        .wd-proc-desktop { display: block; }
        .wd-proc-mobile  { display: none !important; }
        @media (max-width: 768px) {
          .wd-proc-desktop { display: none !important; }
          .wd-proc-mobile  { display: flex !important; }
        }
      `}</style>
    </section>
  );
}
