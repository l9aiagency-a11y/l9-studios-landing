'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

/* ─── Case visual meta (non-translated) ──────────────────── */
const CASE_META = [
  { metric: '300%', beforeGrad: 'linear-gradient(160deg, #78716C 0%, #2C2825 100%)', afterGrad: 'linear-gradient(160deg, #FF6B00 0%, #FFAA00 100%)', accentColor: '#FF6B00', accentBg: 'rgba(255,107,0,0.08)', accentBorder: 'rgba(255,107,0,0.2)', icon: '🪵' },
  { metric: '+40%', beforeGrad: 'linear-gradient(160deg, #64748B 0%, #1E293B 100%)', afterGrad: 'linear-gradient(160deg, #1D4ED8 0%, #60A5FA 100%)', accentColor: '#2563EB', accentBg: 'rgba(37,99,235,0.08)', accentBorder: 'rgba(37,99,235,0.2)', icon: '📊' },
  { metric: '15×', beforeGrad: 'linear-gradient(160deg, #9CA3AF 0%, #374151 100%)', afterGrad: 'linear-gradient(160deg, #DB2777 0%, #FBCFE8 100%)', accentColor: '#DB2777', accentBg: 'rgba(219,39,119,0.08)', accentBorder: 'rgba(219,39,119,0.2)', icon: '💅' },
];

/* ─── Fake website mockup ─────────────────────────────────── */
function WebMockup({ isBefore }: { isBefore: boolean }) {
  const blockA = isBefore ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.28)';
  const blockB = isBefore ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.18)';
  const blockC = isBefore ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.12)';

  return (
    <div style={{ position: 'absolute', inset: 0, padding: '10px', display: 'flex', flexDirection: 'column', gap: '6px', pointerEvents: 'none' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', height: '20px' }}>
        <div style={{ width: '28px', height: '13px', borderRadius: '4px', backgroundColor: blockA }} />
        <div style={{ display: 'flex', gap: isBefore ? '3px' : '8px', marginLeft: isBefore ? '2px' : '8px' }}>
          {(isBefore ? [30, 40, 26, 33, 20] : [28, 34, 22]).map((w, i) => (
            <div key={i} style={{ width: `${w}px`, height: '7px', borderRadius: '3px', backgroundColor: isBefore ? blockC : 'rgba(255,255,255,0.4)' }} />
          ))}
        </div>
        {!isBefore && (
          <div style={{ marginLeft: 'auto', width: '44px', height: '16px', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.85)' }} />
        )}
      </div>

      {/* Hero */}
      <div style={{
        flex: 1, borderRadius: '6px', backgroundColor: blockB,
        padding: '8px 10px', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', gap: isBefore ? '3px' : '5px',
      }}>
        {isBefore ? (
          <>
            <div style={{ display: 'flex', gap: '4px' }}>
              <div style={{ width: '42px', height: '8px', borderRadius: '3px', backgroundColor: 'rgba(255,255,255,0.28)' }} />
              <div style={{ width: '58px', height: '8px', borderRadius: '3px', backgroundColor: 'rgba(255,255,255,0.18)' }} />
            </div>
            <div style={{ width: '88%', height: '6px', borderRadius: '3px', backgroundColor: 'rgba(255,255,255,0.14)' }} />
            <div style={{ width: '65%', height: '6px', borderRadius: '3px', backgroundColor: 'rgba(255,255,255,0.1)' }} />
            <div style={{ width: '32px', height: '12px', borderRadius: '3px', backgroundColor: 'rgba(255,255,255,0.2)', marginTop: '2px' }} />
          </>
        ) : (
          <>
            <div style={{ width: '58%', height: '13px', borderRadius: '4px', backgroundColor: 'rgba(255,255,255,0.75)' }} />
            <div style={{ width: '82%', height: '8px', borderRadius: '3px', backgroundColor: 'rgba(255,255,255,0.45)' }} />
            <div style={{ width: '72%', height: '8px', borderRadius: '3px', backgroundColor: 'rgba(255,255,255,0.32)' }} />
            <div style={{ width: '50px', height: '17px', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.88)', marginTop: '5px' }} />
          </>
        )}
      </div>

      {/* Cards row */}
      <div style={{ display: 'flex', gap: '5px', height: isBefore ? '44px' : '40px' }}>
        {(isBefore ? [1, 2, 3, 4] : [1, 2, 3]).map((_, i) => (
          <div key={i} style={{
            flex: 1, borderRadius: isBefore ? '4px' : '6px',
            backgroundColor: isBefore ? blockC : blockA,
            padding: '5px', display: 'flex', flexDirection: 'column', gap: '3px',
          }}>
            {!isBefore && <div style={{ width: '18px', height: '18px', borderRadius: '5px', backgroundColor: 'rgba(255,255,255,0.5)' }} />}
            <div style={{ width: '90%', height: '5px', borderRadius: '2px', backgroundColor: isBefore ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.5)' }} />
            <div style={{ width: '70%', height: '5px', borderRadius: '2px', backgroundColor: isBefore ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.3)' }} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Case type ───────────────────────────────────────────── */
type CaseData = { company: string; category: string; desc: string; metricLabel: string; metricSub: string; beforeLabel: string; afterLabel: string; metric: string; beforeGrad: string; afterGrad: string; accentColor: string; accentBg: string; accentBorder: string; icon: string };

/* ─── Before / After slider ───────────────────────────────── */
function BeforeAfterSlider({ c, dragHint }: { c: CaseData; dragHint: string }) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePos = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPos(Math.max(3, Math.min(97, ((clientX - rect.left) / rect.width) * 100)));
  }, []);

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: MouseEvent) => updatePos(e.clientX);
    const onTouchMove = (e: TouchEvent) => updatePos(e.touches[0].clientX);
    const onEnd = () => setDragging(false);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onEnd);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onEnd);
    };
  }, [dragging, updatePos]);

  return (
    <div
      ref={containerRef}
      onMouseDown={(e) => { setDragging(true); updatePos(e.clientX); }}
      onTouchStart={(e) => { setDragging(true); updatePos(e.touches[0].clientX); }}
      style={{
        position: 'relative', height: '185px',
        borderRadius: '12px', overflow: 'hidden',
        cursor: 'col-resize', userSelect: 'none', touchAction: 'none',
      }}
    >
      {/* BEFORE */}
      <div style={{ position: 'absolute', inset: 0, background: c.beforeGrad }}>
        <WebMockup isBefore={true} />
      </div>

      {/* AFTER */}
      <div style={{
        position: 'absolute', inset: 0,
        background: c.afterGrad,
        clipPath: `inset(0 ${100 - pos}% 0 0)`,
      }}>
        <WebMockup isBefore={false} />
      </div>

      {/* Divider */}
      <div style={{
        position: 'absolute', top: 0, bottom: 0,
        left: `${pos}%`, width: '2px',
        background: '#FFFFFF',
        transform: 'translateX(-50%)',
        boxShadow: '0 0 10px rgba(0,0,0,0.22)',
        pointerEvents: 'none',
      }} />

      {/* Handle */}
      <div style={{
        position: 'absolute', top: '50%', left: `${pos}%`,
        transform: 'translate(-50%, -50%)',
        width: '34px', height: '34px', borderRadius: '50%',
        backgroundColor: '#FFFFFF',
        boxShadow: '0 2px 14px rgba(0,0,0,0.22)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        pointerEvents: 'none', zIndex: 10,
        transition: dragging ? 'none' : 'box-shadow 0.2s',
      }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M4.5 3L1 7l3.5 4M9.5 3L13 7l-3.5 4" stroke="#374151" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Labels */}
      {pos > 14 && (
        <div style={{
          position: 'absolute', bottom: '8px', left: '8px',
          padding: '2px 8px', borderRadius: '5px',
          backgroundColor: 'rgba(0,0,0,0.45)',
          fontFamily: "'Inter', sans-serif",
          fontSize: '9px', fontWeight: 700, color: '#FFFFFF',
          letterSpacing: '0.07em', textTransform: 'uppercase' as const,
          pointerEvents: 'none',
        }}>
          {c.beforeLabel}
        </div>
      )}
      {pos < 86 && (
        <div style={{
          position: 'absolute', bottom: '8px', right: '8px',
          padding: '2px 8px', borderRadius: '5px',
          backgroundColor: 'rgba(0,0,0,0.3)',
          fontFamily: "'Inter', sans-serif",
          fontSize: '9px', fontWeight: 700, color: '#FFFFFF',
          letterSpacing: '0.07em', textTransform: 'uppercase' as const,
          pointerEvents: 'none',
        }}>
          {c.afterLabel}
        </div>
      )}

      {/* Hint (fades after drag) */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        opacity: dragging ? 0 : 0.6,
        transition: 'opacity 0.3s',
        pointerEvents: 'none',
        fontFamily: "'Inter', sans-serif",
        fontSize: '10px', fontWeight: 600, color: '#FFFFFF',
        letterSpacing: '0.05em',
        textShadow: '0 1px 4px rgba(0,0,0,0.4)',
        marginTop: '28px',
      }}>
        {dragHint}
      </div>
    </div>
  );
}

/* ─── Single case card ────────────────────────────────────── */
function CaseCard({ c, index, inView, dragHint }: { c: CaseData; index: number; inView: boolean; dragHint: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.13, ease: [0.22, 1, 0.36, 1] }}
      style={{
        borderRadius: '20px',
        backgroundColor: '#FFFFFF',
        border: '1px solid rgba(0,0,0,0.07)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
        overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
      }}
    >
      {/* Slider */}
      <div style={{ padding: '14px 14px 0' }}>
        <BeforeAfterSlider c={c} dragHint={dragHint} />
      </div>

      {/* Body */}
      <div style={{ padding: '14px 18px 18px', flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Category chip */}
        <span style={{
          display: 'inline-block',
          padding: '3px 10px',
          borderRadius: '100px',
          backgroundColor: c.accentBg,
          border: `1px solid ${c.accentBorder}`,
          fontFamily: "'Inter', sans-serif",
          fontSize: '10px', fontWeight: 700,
          color: c.accentColor,
          letterSpacing: '0.07em',
          textTransform: 'uppercase' as const,
          marginBottom: '8px',
          alignSelf: 'flex-start',
        }}>
          {c.icon} {c.category}
        </span>

        {/* Company */}
        <h3 style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '16px', fontWeight: 800,
          color: '#111827', marginBottom: '6px',
          letterSpacing: '-0.3px',
        }}>
          {c.company}
        </h3>

        {/* Desc */}
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '13px', color: '#6B7280',
          lineHeight: 1.6, marginBottom: '14px', flex: 1,
        }}>
          {c.desc}
        </p>

        {/* Metric */}
        <div style={{
          padding: '12px 14px',
          borderRadius: '12px',
          backgroundColor: c.accentBg,
          border: `1px solid ${c.accentBorder}`,
          display: 'flex', alignItems: 'center', gap: '12px',
        }}>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '28px', fontWeight: 800,
            color: c.accentColor,
            letterSpacing: '-1px', lineHeight: 1,
            flexShrink: 0,
          }}>
            {c.metric}
          </span>
          <div>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px', fontWeight: 700,
              color: '#111827', lineHeight: 1.3,
            }}>
              {c.metricLabel}
            </p>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px', color: '#9CA3AF',
              lineHeight: 1.3, marginTop: '2px',
            }}>
              {c.metricSub}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Main export ─────────────────────────────────────────── */
export default function WDPortfolio() {
  const { t } = useLanguage();
  const CASES: CaseData[] = t.portfolio.cases.map((c, i) => ({ ...c, ...CASE_META[i] }));
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section
      id="portfolio"
      style={{ padding: '96px 24px', backgroundColor: '#F9FAFB', position: 'relative' }}
    >
      {/* Background orb */}
      <div style={{
        position: 'absolute', top: '5%', left: '50%',
        transform: 'translateX(-50%)',
        width: '900px', height: '500px',
        background: 'radial-gradient(ellipse, rgba(255,107,0,0.04) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1080px', margin: '0 auto' }}>

        {/* Heading */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginBottom: '52px' }}
        >
          <h2 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(28px, 4vw, 44px)',
            fontWeight: 800,
            color: '#111827',
            lineHeight: 1.15,
            letterSpacing: '-1px',
            marginBottom: '14px',
          }}>
            {t.portfolio.heading}
            <span style={{
              background: 'linear-gradient(90deg, #FF6B00, #FF8C00, #FFAA00, #FF6B00)',
              backgroundSize: '300% 300%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'wdPortGrad 3.5s ease-in-out infinite',
              display: 'inline-block',
            }}>
              {t.portfolio.headingAccent}
            </span>
          </h2>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '15px', color: '#9CA3AF',
            maxWidth: '420px', margin: '0 auto', lineHeight: 1.7,
          }}>
            {t.portfolio.subheading}
          </p>
        </motion.div>

        {/* Grid */}
        <div
          className="wd-portfolio-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}
        >
          {CASES.map((c, i) => (
            <CaseCard key={c.company} c={c} index={i} inView={inView} dragHint={t.portfolio.dragHint} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes wdPortGrad {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @media (max-width: 900px) {
          .wd-portfolio-grid { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 901px) and (max-width: 1100px) {
          .wd-portfolio-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
