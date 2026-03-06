'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

const ease = [0.22, 1, 0.36, 1] as const;
const font = "'Inter', sans-serif";
const mono = "'JetBrains Mono', monospace";

/* ═══════════════════════════════════════════════════════════════
   CountUp — animated number counter
   ═══════════════════════════════════════════════════════════════ */
function CountUp({ end, duration = 1, active }: { end: number; duration?: number; active: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) { setCount(0); return; }
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));
      if (progress >= 1) clearInterval(interval);
    }, 16);
    return () => clearInterval(interval);
  }, [active, end, duration]);

  return <span>{count.toLocaleString('cs-CZ')}</span>;
}

/* ═══════════════════════════════════════════════════════════════
   TAB 01 — Before/After Split Screen Slider
   ═══════════════════════════════════════════════════════════════ */
function SliderVisual({ active }: { active: boolean }) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const hasPlayed = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current || !isDragging.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pos = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(10, Math.min(90, pos)));
  }, []);

  // Auto-demo on first activation
  useEffect(() => {
    if (!active || hasPlayed.current) return;
    hasPlayed.current = true;
    const t1 = setTimeout(() => setSliderPos(20), 500);
    const t2 = setTimeout(() => setSliderPos(80), 1300);
    const t3 = setTimeout(() => setSliderPos(50), 2100);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [active]);

  // Interpolated stats
  const pageSpeed = Math.round(23 + (98 - 23) * (sliderPos / 100));
  const conversion = (0.3 + (4.2 - 0.3) * (sliderPos / 100)).toFixed(1);
  const loadTime = (8.2 - (8.2 - 0.8) * (sliderPos / 100)).toFixed(1);
  const speedColor = pageSpeed < 50 ? '#EF4444' : pageSpeed < 80 ? '#F59E0B' : '#22C55E';

  const BadWebMockup = () => (
    <div style={{ width: '100%', height: '100%', background: '#F2F2F2', position: 'relative' }}>
      {/* Label */}
      <span style={{
        position: 'absolute', top: 16, left: 16, zIndex: 5,
        background: 'rgba(239,68,68,0.9)', color: 'white',
        padding: '4px 12px', borderRadius: 6, fontSize: 11,
        fontWeight: 600, letterSpacing: '1px', fontFamily: mono,
      }}>BEZ NÁS</span>

      {/* Bad navbar */}
      <div style={{ padding: '12px 16px', background: '#E5E5E5', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 40, height: 10, background: '#999', borderRadius: 2 }} />
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
          <div style={{ width: 50, height: 8, background: '#BBB', borderRadius: 2 }} />
          <div style={{ width: 30, height: 8, background: '#BBB', borderRadius: 2 }} />
          <div style={{ width: 65, height: 8, background: '#BBB', borderRadius: 2 }} />
        </div>
      </div>

      {/* Bad hero */}
      <div style={{ padding: '20px 24px 12px' }}>
        <div style={{ width: '40%', height: 10, background: '#CCC', borderRadius: 2, marginBottom: 8 }} />
        <div style={{ width: '60%', height: 6, background: '#DDD', borderRadius: 2 }} />
      </div>

      {/* Asymmetric cards */}
      <div style={{ display: 'flex', gap: 8, padding: '8px 24px' }}>
        <div style={{ width: '60%', height: 80, background: '#E0E0E0', borderRadius: 6, padding: 10 }}>
          <div style={{ width: '90%', height: 5, background: '#CCC', borderRadius: 2, marginBottom: 4 }} />
          <div style={{ width: '70%', height: 5, background: '#CCC', borderRadius: 2, marginBottom: 4 }} />
          <div style={{ width: '50%', height: 5, background: '#CCC', borderRadius: 2 }} />
        </div>
        <div style={{ width: '40%', height: 60, background: '#E8E8E8', borderRadius: 6, padding: 10 }}>
          <div style={{ width: '80%', height: 5, background: '#CCC', borderRadius: 2, marginBottom: 4 }} />
          <div style={{ width: '40%', height: 5, background: '#CCC', borderRadius: 2 }} />
        </div>
      </div>

      {/* Cookie popup */}
      <div style={{
        position: 'absolute', bottom: 60, left: '10%', right: '10%',
        background: 'rgba(100,100,100,0.85)', borderRadius: 8, padding: '12px 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ width: '60%' }}>
          <div style={{ width: '80%', height: 5, background: 'rgba(255,255,255,0.4)', borderRadius: 2, marginBottom: 4 }} />
          <div style={{ width: '50%', height: 5, background: 'rgba(255,255,255,0.3)', borderRadius: 2 }} />
        </div>
        <div style={{ width: 50, height: 20, background: 'rgba(255,255,255,0.3)', borderRadius: 4 }} />
      </div>

      {/* Stats bar */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        background: 'rgba(0,0,0,0.85)', padding: '10px 20px',
        display: 'flex', alignItems: 'center', gap: 16,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{
            width: 28, height: 28, borderRadius: '50%', border: '3px solid #EF4444',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontFamily: mono, fontSize: 10, fontWeight: 800, color: '#EF4444' }}>23</span>
          </div>
          <span style={{ fontFamily: mono, fontSize: 10, color: '#999' }}>PageSpeed</span>
        </div>
        <span style={{ fontFamily: mono, fontSize: 11, color: '#EF4444' }}>Konverze: 0.3%</span>
        <span style={{ fontFamily: mono, fontSize: 11, color: '#EF4444' }}>Načtení: 8.2s</span>
      </div>
    </div>
  );

  const GoodWebMockup = () => (
    <div style={{ width: '100%', height: '100%', background: '#0A0A0A', position: 'relative' }}>
      {/* Label */}
      <span style={{
        position: 'absolute', top: 16, right: 16, zIndex: 5,
        background: 'rgba(255,107,0,0.9)', color: 'white',
        padding: '4px 12px', borderRadius: 6, fontSize: 11,
        fontWeight: 600, letterSpacing: '1px', fontFamily: mono,
      }}>S L9 AI STUDIOS</span>

      {/* Clean navbar */}
      <div style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center' }}>
        <div style={{ width: 50, height: 12, background: '#FF6B00', borderRadius: 3 }} />
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 16, alignItems: 'center' }}>
          <div style={{ width: 35, height: 8, background: 'rgba(255,255,255,0.4)', borderRadius: 2 }} />
          <div style={{ width: 35, height: 8, background: 'rgba(255,255,255,0.4)', borderRadius: 2 }} />
          <div style={{ width: 35, height: 8, background: 'rgba(255,255,255,0.4)', borderRadius: 2 }} />
          <div style={{ width: 60, height: 22, background: '#FF6B00', borderRadius: 6 }} />
        </div>
      </div>

      {/* Clean hero */}
      <div style={{ padding: '28px 24px 16px' }}>
        <div style={{ width: '70%', height: 14, background: 'rgba(255,255,255,0.9)', borderRadius: 3, marginBottom: 8 }} />
        <div style={{ width: '50%', height: 8, background: 'rgba(255,255,255,0.3)', borderRadius: 2, marginBottom: 16 }} />
        <div style={{ width: 100, height: 28, background: '#FF6B00', borderRadius: 8 }} />
      </div>

      {/* 3 symmetric cards */}
      <div style={{ display: 'flex', gap: 10, padding: '8px 24px' }}>
        {[1, 2, 3].map(i => (
          <div key={i} style={{
            flex: 1, height: 70, background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 8, padding: 10,
          }}>
            <div style={{ width: 20, height: 20, background: 'rgba(255,107,0,0.2)', borderRadius: 6, marginBottom: 6 }} />
            <div style={{ width: '80%', height: 4, background: 'rgba(255,255,255,0.2)', borderRadius: 2, marginBottom: 3 }} />
            <div style={{ width: '60%', height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2 }} />
          </div>
        ))}
      </div>

      {/* Stats bar */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        background: 'rgba(0,0,0,0.9)', padding: '10px 20px',
        display: 'flex', alignItems: 'center', gap: 16,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{
            width: 28, height: 28, borderRadius: '50%', border: '3px solid #22C55E',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontFamily: mono, fontSize: 10, fontWeight: 800, color: '#22C55E' }}>98</span>
          </div>
          <span style={{ fontFamily: mono, fontSize: 10, color: '#999' }}>PageSpeed</span>
        </div>
        <span style={{ fontFamily: mono, fontSize: 11, color: '#22C55E' }}>Konverze: 4.2%</span>
        <span style={{ fontFamily: mono, fontSize: 11, color: '#22C55E' }}>Načtení: 0.8s</span>
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      <div
        ref={containerRef}
        className="wd-slider-container"
        style={{
          position: 'relative', height: 500, borderRadius: 16,
          overflow: 'hidden', cursor: 'ew-resize', userSelect: 'none',
        }}
        onMouseDown={() => { isDragging.current = true; }}
        onMouseMove={(e) => handleMove(e.clientX)}
        onMouseUp={() => { isDragging.current = false; }}
        onMouseLeave={() => { isDragging.current = false; }}
        onTouchStart={() => { isDragging.current = true; }}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
        onTouchEnd={() => { isDragging.current = false; }}
      >
        {/* Left side */}
        <div style={{
          position: 'absolute', inset: 0,
          clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
        }}>
          <BadWebMockup />
        </div>

        {/* Right side */}
        <div style={{
          position: 'absolute', inset: 0,
          clipPath: `inset(0 0 0 ${sliderPos}%)`,
        }}>
          <GoodWebMockup />
        </div>

        {/* Slider line */}
        <div style={{
          position: 'absolute', left: `${sliderPos}%`, top: 0, bottom: 0,
          width: 2, background: '#FF6B00', zIndex: 10,
          transform: 'translateX(-50%)', pointerEvents: 'none',
        }}>
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 40, height: 40, borderRadius: '50%',
            background: '#FF6B00', border: '3px solid white',
            boxShadow: '0 0 20px rgba(255,107,0,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            pointerEvents: 'auto', cursor: 'ew-resize',
          }}>
            <span style={{ color: 'white', fontSize: 14, fontWeight: 700, lineHeight: 1 }}>⟨⟩</span>
          </div>
        </div>
      </div>

      {/* Interpolated stats bar */}
      <div style={{
        display: 'flex', justifyContent: 'center', gap: 32,
        marginTop: 16, flexWrap: 'wrap',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%', border: `3px solid ${speedColor}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontFamily: mono, fontSize: 11, fontWeight: 800, color: speedColor }}>{pageSpeed}</span>
          </div>
          <span style={{ fontFamily: font, fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>PageSpeed</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: speedColor }}>{conversion}%</span>
          <span style={{ fontFamily: font, fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>Konverze</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, color: speedColor }}>{loadTime}s</span>
          <span style={{ fontFamily: font, fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>Načtení</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   TAB 02 — Live Resize Demo
   ═══════════════════════════════════════════════════════════════ */
function ResizeVisual({ active }: { active: boolean }) {
  const [phase, setPhase] = useState(0);
  const [browserWidth, setBrowserWidth] = useState('100%');
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const startSequence = useCallback(() => {
    setPhase(0);
    setBrowserWidth('100%');
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];

    const sequence = [
      { delay: 1500, action: () => { setPhase(1); setBrowserWidth('65%'); } },
      { delay: 3500, action: () => { setPhase(2); setBrowserWidth('35%'); } },
      { delay: 6000, action: () => { setPhase(3); } },
    ];

    sequence.forEach(({ delay, action }) => {
      timeoutsRef.current.push(setTimeout(action, delay));
    });
  }, []);

  useEffect(() => {
    if (!active) {
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
      setPhase(0);
      setBrowserWidth('100%');
      return;
    }
    startSequence();
    return () => { timeoutsRef.current.forEach(clearTimeout); };
  }, [active, startSequence]);

  const badgeConfig = [
    { text: '✓ Desktop OK', bg: '#22C55E' },
    { text: '⚠ Tablet', bg: '#F59E0B' },
    { text: '✗ Mobil', bg: '#EF4444' },
    { text: '✗ Mobil', bg: '#EF4444' },
  ][phase];

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', position: 'relative' }}>
      {/* Status badge */}
      <AnimatePresence mode="wait">
        <motion.div
          key={phase}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 5 }}
          transition={{ duration: 0.2 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: badgeConfig.bg, borderRadius: 6,
            padding: '4px 12px', marginBottom: 12,
          }}
        >
          <span style={{ fontFamily: mono, fontSize: 11, fontWeight: 700, color: 'white' }}>
            {badgeConfig.text}
          </span>
        </motion.div>
      </AnimatePresence>

      {/* Browser frame */}
      <AnimatePresence mode="wait">
        {phase < 3 ? (
          <motion.div
            key="browser"
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
          >
            {/* Browser chrome */}
            <div style={{
              background: '#1A1A1A', borderRadius: '12px 12px 0 0',
              padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F56' }} />
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FFBD2E' }} />
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#27C93F' }} />
              <div style={{
                flex: 1, background: '#2A2A2A', borderRadius: 6,
                padding: '6px 12px', fontSize: 11, color: '#888',
                marginLeft: 8, fontFamily: mono,
              }}>vas-web.cz</div>
            </div>

            {/* Browser viewport */}
            <div style={{
              background: '#FFFFFF', borderRadius: '0 0 12px 12px',
              overflow: 'hidden', width: browserWidth, maxWidth: '100%',
              margin: '0 auto', transition: 'width 2s ease-in-out',
              minHeight: 300, position: 'relative',
            }}>
              {/* Navbar */}
              <div style={{
                display: 'flex', justifyContent: 'space-between', padding: '12px 16px',
                borderBottom: '1px solid #eee', overflow: 'hidden',
              }}>
                <div style={{ width: 60, height: 14, background: '#333', borderRadius: 2, flexShrink: 0 }} />
                <div style={{ display: 'flex', gap: 16, flexShrink: 0 }}>
                  <div style={{ width: 40, height: 10, background: '#999', borderRadius: 2 }} />
                  <div style={{ width: 40, height: 10, background: '#999', borderRadius: 2 }} />
                  <div style={{ width: 40, height: 10, background: '#999', borderRadius: 2 }} />
                  <div style={{ width: 60, height: 24, background: '#FF6B00', borderRadius: 4 }} />
                </div>
              </div>

              {/* Hero */}
              <div style={{ padding: '24px 16px' }}>
                <div style={{ width: '80%', height: 20, background: '#222', borderRadius: 3, marginBottom: 8 }} />
                <div style={{ width: '60%', height: 12, background: '#888', borderRadius: 2, marginBottom: 16 }} />
                <div style={{ width: 120, height: 32, background: '#FF6B00', borderRadius: 6 }} />
              </div>

              {/* 3 Feature cards */}
              <div style={{ display: 'flex', gap: 12, padding: '0 16px 24px', overflow: 'visible' }}>
                {[1, 2, 3].map(i => (
                  <div key={i} style={{
                    flex: '0 0 30%', background: '#F5F5F5', borderRadius: 8,
                    padding: 12, minWidth: 150,
                  }}>
                    <div style={{ width: '100%', height: 8, background: '#DDD', borderRadius: 2, marginBottom: 6 }} />
                    <div style={{ width: '70%', height: 6, background: '#EEE', borderRadius: 2 }} />
                  </div>
                ))}
              </div>

              {/* Finger cursor on mobile phase */}
              {phase === 2 && (
                <motion.div
                  style={{
                    position: 'absolute', bottom: '40%', right: '20%',
                    width: 20, height: 20, borderRadius: '50%',
                    border: '2px solid rgba(255,107,0,0.6)',
                    background: 'rgba(255,107,0,0.2)',
                    zIndex: 5,
                  }}
                  animate={{
                    x: [0, 5, -3, 8, 0],
                    y: [0, -2, 3, -1, 0],
                    scale: [1, 0.8, 1, 0.8, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}

              {/* Cookie popup on mobile phase */}
              {phase === 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.3 }}
                  style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    background: 'rgba(50,50,50,0.95)', padding: '10px 12px',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  }}
                >
                  <div style={{ width: '60%' }}>
                    <div style={{ width: '80%', height: 4, background: 'rgba(255,255,255,0.4)', borderRadius: 2, marginBottom: 3 }} />
                    <div style={{ width: '50%', height: 4, background: 'rgba(255,255,255,0.3)', borderRadius: 2 }} />
                  </div>
                  <div style={{ width: 40, height: 16, background: 'rgba(255,255,255,0.3)', borderRadius: 3 }} />
                </motion.div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="verdict"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ textAlign: 'center', padding: '60px 20px' }}
          >
            <motion.p
              animate={{ x: [0, -3, 3, -3, 3, 0] }}
              transition={{ duration: 0.4, delay: 0.3 }}
              style={{ fontSize: 64, fontWeight: 800, color: '#EF4444', margin: 0, fontFamily: font }}
            >
              68%
            </motion.p>
            <p style={{ fontSize: 18, color: '#999', marginTop: 8, fontFamily: font }}>
              vašich návštěvníků vidí <strong style={{ color: 'white' }}>tuhle verzi</strong>.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Replay button */}
      <div style={{ textAlign: 'center', marginTop: 16 }}>
        <button
          onClick={startSequence}
          style={{
            background: 'none', border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: 8, padding: '6px 16px', cursor: 'pointer',
            fontFamily: font, fontSize: 13, color: 'rgba(255,255,255,0.5)',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#FF6B00'; e.currentTarget.style.color = '#FF6B00'; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
        >
          ↻ Přehrát znovu
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   TAB 03 — Funnel Visualization
   ═══════════════════════════════════════════════════════════════ */
function FunnelVisual({ active }: { active: boolean }) {
  const funnelSteps = [
    {
      label: '1 000 návštěvníků/měsíc',
      sublabel: 'přijde na váš web',
      count: 1000,
      width: '100%',
      color: '#22C55E',
      leakText: '60% odejde — špatný první dojem',
      leakColor: '#EF4444',
    },
    {
      label: '400 zůstane na webu',
      sublabel: 'ale nemůže najít co hledá',
      count: 400,
      width: '65%',
      color: '#F59E0B',
      leakText: '70% nedokončí — žádné jasné CTA',
      leakColor: '#EF4444',
    },
    {
      label: '120 klikne na CTA',
      sublabel: 'ale formulář nefunguje na mobilu',
      count: 120,
      width: '35%',
      color: '#F97316',
      leakText: '85% odpadne — rozbitý checkout',
      leakColor: '#EF4444',
    },
    {
      label: '18 skutečně objedná',
      sublabel: 'a vy přicházíte o 162 zákazníků',
      count: 18,
      width: '12%',
      color: '#EF4444',
      leakText: null,
      leakColor: '#EF4444',
    },
  ];

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      {funnelSteps.map((step, index) => (
        <React.Fragment key={index}>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={active ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
            transition={{ duration: 0.6, delay: index * 0.4 }}
            style={{
              width: step.width,
              margin: '0 auto',
              background: `linear-gradient(135deg, ${step.color}25, ${step.color}10)`,
              border: `1px solid ${step.color}40`,
              borderRadius: 12,
              padding: '16px 24px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              transformOrigin: 'center',
            }}
          >
            <div style={{ minWidth: 0 }}>
              <p style={{ fontWeight: 700, color: 'white', fontSize: 15, margin: 0, fontFamily: font }}>{step.label}</p>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, marginTop: 2, margin: '2px 0 0', fontFamily: font }}>{step.sublabel}</p>
            </div>
            <span style={{ fontFamily: mono, fontSize: 28, fontWeight: 800, color: step.color, flexShrink: 0, marginLeft: 12 }}>
              <CountUp end={step.count} duration={1} active={active} />
            </span>
          </motion.div>

          {/* Leak section */}
          {step.leakText && (
            <div style={{ position: 'relative', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <motion.p
                initial={{ opacity: 0 }}
                animate={active ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: index * 0.4 + 0.3 }}
                style={{
                  color: step.leakColor, fontSize: 13, fontWeight: 500,
                  textAlign: 'center', zIndex: 2, margin: 0, fontFamily: font,
                }}
              >
                ↓ {step.leakText}
              </motion.p>
              {/* Particles */}
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 0, x: 0 }}
                  animate={active ? {
                    opacity: [0, 0.6, 0],
                    y: [0, 20 + Math.random() * 20],
                    x: [(Math.random() - 0.5) * 200, (Math.random() - 0.5) * 300],
                  } : {}}
                  transition={{
                    duration: 1.5,
                    delay: index * 0.4 + 0.2 + Math.random() * 0.5,
                    ease: 'easeOut',
                  }}
                  style={{
                    position: 'absolute',
                    width: 4 + Math.random() * 4,
                    height: 4 + Math.random() * 4,
                    borderRadius: '50%',
                    background: step.leakColor,
                    top: '50%', left: '50%',
                    pointerEvents: 'none',
                  }}
                />
              ))}
            </div>
          )}
        </React.Fragment>
      ))}

      {/* Final verdict */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ delay: funnelSteps.length * 0.4 + 0.5, duration: 0.6 }}
        style={{ textAlign: 'center', marginTop: 40, padding: '32px 0' }}
      >
        <motion.p
          animate={active ? { x: [0, -3, 3, -3, 3, 0] } : {}}
          transition={{ duration: 0.4, delay: funnelSteps.length * 0.4 + 1 }}
          style={{ fontSize: 'clamp(32px, 6vw, 56px)', fontWeight: 800, margin: 0, fontFamily: font }}
        >
          <span style={{ color: '#EF4444' }}>−162</span>
          <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.6em' }}> zákazníků měsíčně</span>
        </motion.p>
        <p style={{ color: 'rgba(255,255,255,0.4)', marginTop: 12, fontSize: 16, fontFamily: font }}>
          Mohlo jich být <strong style={{ color: '#22C55E' }}>180</strong>. Je jich <strong style={{ color: '#EF4444' }}>18</strong>.
        </p>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   Main Section — Tab Controller
   ═══════════════════════════════════════════════════════════════ */
export default function WDProblem() {
  const { t } = useLanguage();
  const tr = t.problem;
  const [activeTab, setActiveTab] = useState(0);
  const [progressKey, setProgressKey] = useState(0);
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const TAB_TITLES = [
    tr.cards[0]?.title || 'Ztráta důvěry na první pohled',
    tr.cards[1]?.title || 'Neresponzivita na mobilu',
    tr.cards[2]?.title || 'Web bez konverzí',
  ];

  const switchTab = useCallback((index: number) => {
    setActiveTab(index);
    setProgressKey(k => k + 1);
    // Reset auto-play timer
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(() => {
      setActiveTab(prev => (prev + 1) % 3);
      setProgressKey(k => k + 1);
    }, 12000);
  }, []);

  // Auto-play on mount
  useEffect(() => {
    autoPlayRef.current = setInterval(() => {
      setActiveTab(prev => (prev + 1) % 3);
      setProgressKey(k => k + 1);
    }, 12000);
    return () => { if (autoPlayRef.current) clearInterval(autoPlayRef.current); };
  }, []);

  return (
    <section
      id="problem"
      style={{
        background: '#0A0A0A',
        padding: '80px 24px',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1152, margin: '0 auto' }}>
        {/* Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: 7, height: 7, borderRadius: '50%', background: '#FF6B00', display: 'inline-block', flexShrink: 0 }}
          />
          <span style={{
            fontFamily: mono, fontSize: 12, fontWeight: 600,
            letterSpacing: '1.5px', textTransform: 'uppercase', color: '#FF6B00',
          }}>
            {tr.badge}
          </span>
        </div>

        {/* Heading */}
        <h2 style={{
          fontFamily: font, fontWeight: 800,
          fontSize: 'clamp(28px, 4vw, 44px)', letterSpacing: '-0.8px',
          lineHeight: 1.15, color: '#FFFFFF', margin: '0 0 8px',
        }}>
          {tr.heading}<span style={{ color: '#FF6B00' }}>{tr.headingGrad}</span>
        </h2>
        <p style={{
          fontFamily: font, fontSize: 15, color: 'rgba(255,255,255,0.5)',
          lineHeight: 1.6, margin: '0 0 40px', maxWidth: 500,
        }}>
          {tr.subheading}
        </p>

        {/* Tab row */}
        <div style={{ position: 'relative', marginBottom: 40 }}>
          <div style={{
            display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.1)',
            overflowX: 'auto',
          }}>
            {TAB_TITLES.map((title, i) => (
              <button
                key={i}
                onClick={() => switchTab(i)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  padding: '14px 24px',
                  borderBottom: activeTab === i ? '2px solid #FF6B00' : '2px solid transparent',
                  fontFamily: font, fontSize: 14, fontWeight: 600,
                  color: activeTab === i ? '#FFFFFF' : '#6B7280',
                  transition: 'all 0.25s',
                  whiteSpace: 'nowrap',
                  display: 'flex', alignItems: 'center', gap: 8,
                }}
              >
                <span style={{
                  fontFamily: mono, fontSize: 12, fontWeight: 700,
                  color: activeTab === i ? '#FF6B00' : '#555',
                }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {title}
              </button>
            ))}
          </div>

          {/* Progress bar */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            height: 2, background: 'rgba(255,255,255,0.05)',
          }}>
            <motion.div
              key={progressKey}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 12, ease: 'linear' }}
              style={{ height: '100%', background: '#FF6B00', borderRadius: 1 }}
            />
          </div>
        </div>

        {/* Tab content */}
        <div style={{ minHeight: 500 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease }}
            >
              {activeTab === 0 && <SliderVisual active={activeTab === 0} />}
              {activeTab === 1 && <ResizeVisual active={activeTab === 1} />}
              {activeTab === 2 && <FunnelVisual active={activeTab === 2} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 768px) {
          .wd-slider-container {
            height: 400px !important;
          }
        }
      `}</style>
    </section>
  );
}
