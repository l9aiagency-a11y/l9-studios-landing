'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

/* ─── Case visual meta ────────────────────────────────────── */
const CASE_META = [
  { metric: '300%', beforeGrad: 'linear-gradient(160deg, #E4E4E7 0%, #A1A1AA 100%)', afterGrad: 'linear-gradient(160deg, #FF6B00 0%, #FFAA00 100%)', accentColor: '#FF6B00', accentBg: 'rgba(255,107,0,0.08)', accentBorder: 'rgba(255,107,0,0.2)', icon: '🪵' },
  { metric: '+40%', beforeGrad: 'linear-gradient(160deg, #E4E4E7 0%, #A1A1AA 100%)', afterGrad: 'linear-gradient(160deg, #1D4ED8 0%, #60A5FA 100%)', accentColor: '#2563EB', accentBg: 'rgba(37,99,235,0.08)', accentBorder: 'rgba(37,99,235,0.2)', icon: '📊' },
  { metric: '15×', beforeGrad: 'linear-gradient(160deg, #E4E4E7 0%, #A1A1AA 100%)', afterGrad: 'linear-gradient(160deg, #DB2777 0%, #FBCFE8 100%)', accentColor: '#DB2777', accentBg: 'rgba(219,39,119,0.08)', accentBorder: 'rgba(219,39,119,0.2)', icon: '💅' },
];

/* ─── Avatar photos (matched by initials) ─────────────────── */
const AVATAR_PHOTOS: Record<string, string> = {
  MT: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=84&h=84&fit=crop&crop=faces',
  LH: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=84&h=84&fit=crop&crop=faces',
  JN: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=84&h=84&fit=crop&crop=faces',
  TN: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=84&h=84&fit=crop&crop=faces',
  PK: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=84&h=84&fit=crop&crop=faces',
  JM: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=84&h=84&fit=crop&crop=faces',
};

/* ─── Logos marquee ───────────────────────────────────────── */
const LOGOS = ['STAVEKO', 'KRÁSA+', 'FINOVA', 'DŘEVOMIX', 'PRESTO'];

function MarqueeStrip() {
  const doubled = [...LOGOS, ...LOGOS];
  return (
    <div style={{
      overflow: 'hidden',
      borderTop: '1px solid rgba(0,0,0,0.08)',
      borderBottom: '1px solid rgba(0,0,0,0.08)',
      padding: '14px 0',
      maskImage: 'linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)',
      WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)',
      background: '#F8F8F8',
    }}>
      <div style={{ display: 'flex', width: 'max-content', animation: 'wdTrustMarquee 22s linear infinite' }}>
        {doubled.map((name, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 28px', flexShrink: 0 }}>
            <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
              <rect width="18" height="18" rx="4" fill="rgba(0,0,0,0.08)" />
              <rect x="3" y="7" width="12" height="2" rx="1" fill="rgba(0,0,0,0.25)" />
              <rect x="5" y="11" width="8" height="2" rx="1" fill="rgba(0,0,0,0.25)" />
              <rect x="6" y="3" width="6" height="2" rx="1" fill="rgba(0,0,0,0.25)" />
            </svg>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(0,0,0,0.35)' }}>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Stars ───────────────────────────────────────────────── */
function Stars({ inView, delay = 0 }: { inView: boolean; delay?: number }) {
  return (
    <div style={{ display: 'flex', gap: '3px', marginBottom: '14px' }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.svg
          key={i} width="14" height="14" viewBox="0 0 20 20" fill="#FF6B00"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.3, delay: delay + i * 0.06, type: 'spring', stiffness: 300 }}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </motion.svg>
      ))}
    </div>
  );
}

/* ─── Web mockup (realistic website wireframe) ────────────── */
function WebMockup({ isBefore }: { isBefore: boolean }) {
  if (isBefore) {
    // Old/dated website on light gray bg — wireframe, cluttered, no visual hierarchy
    return (
      <div style={{ position: 'absolute', inset: 0, padding: '12px', display: 'flex', flexDirection: 'column', gap: '0', pointerEvents: 'none' }}>

        {/* Browser chrome — dull dots */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
          {['rgba(0,0,0,0.18)', 'rgba(0,0,0,0.12)', 'rgba(0,0,0,0.08)'].map((c, i) => (
            <div key={i} style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: c }} />
          ))}
          <div style={{ flex: 1, height: '10px', borderRadius: '4px', backgroundColor: 'rgba(0,0,0,0.1)', marginLeft: '6px' }} />
        </div>

        {/* Old navbar: logo + 6 cramped nav items + phone number */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '3px', backgroundColor: 'rgba(0,0,0,0.12)', padding: '5px 7px', marginBottom: '2px' }}>
          <div style={{ width: '24px', height: '11px', borderRadius: '2px', backgroundColor: 'rgba(0,0,0,0.22)', marginRight: '4px', flexShrink: 0 }} />
          {[22, 28, 20, 26, 18, 24].map((w, i) => (
            <div key={i} style={{ width: `${w}px`, height: '5px', borderRadius: '2px', backgroundColor: 'rgba(0,0,0,0.18)' }} />
          ))}
          <div style={{ marginLeft: 'auto', width: '44px', height: '5px', borderRadius: '2px', backgroundColor: 'rgba(0,0,0,0.13)', flexShrink: 0 }} />
        </div>

        {/* Thin divider */}
        <div style={{ height: '1px', backgroundColor: 'rgba(0,0,0,0.1)', marginBottom: '7px' }} />

        {/* Hero: small centered heading, body text, tiny outlined button */}
        <div style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.06)', borderRadius: '4px', border: '1px dashed rgba(0,0,0,0.15)', padding: '10px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '4px', marginBottom: '7px' }}>
          <div style={{ width: '52%', height: '9px', borderRadius: '3px', backgroundColor: 'rgba(0,0,0,0.28)' }} />
          <div style={{ width: '80%', height: '5px', borderRadius: '2px', backgroundColor: 'rgba(0,0,0,0.14)' }} />
          <div style={{ width: '72%', height: '5px', borderRadius: '2px', backgroundColor: 'rgba(0,0,0,0.11)' }} />
          <div style={{ width: '60%', height: '5px', borderRadius: '2px', backgroundColor: 'rgba(0,0,0,0.09)' }} />
          {/* Old button: outlined, small, centered */}
          <div style={{ width: '36px', height: '11px', borderRadius: '3px', border: '1px solid rgba(0,0,0,0.3)', marginTop: '4px' }} />
        </div>

        {/* 4 text-only service boxes — no icons, cluttered */}
        <div style={{ display: 'flex', gap: '4px', height: '46px', marginBottom: '7px' }}>
          {[1, 2, 3, 4].map(i => (
            <div key={i} style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.12)', borderRadius: '3px', padding: '5px' }}>
              <div style={{ width: '90%', height: '4px', borderRadius: '2px', backgroundColor: 'rgba(0,0,0,0.22)', marginBottom: '3px' }} />
              <div style={{ width: '75%', height: '3px', borderRadius: '2px', backgroundColor: 'rgba(0,0,0,0.14)', marginBottom: '2px' }} />
              <div style={{ width: '60%', height: '3px', borderRadius: '2px', backgroundColor: 'rgba(0,0,0,0.1)' }} />
            </div>
          ))}
        </div>

        {/* Footer stripe */}
        <div style={{ height: '16px', backgroundColor: 'rgba(0,0,0,0.14)', borderRadius: '3px', display: 'flex', alignItems: 'center', paddingLeft: '7px', gap: '8px' }}>
          {[28, 22, 26, 18].map((w, i) => (
            <div key={i} style={{ width: `${w}px`, height: '4px', borderRadius: '2px', backgroundColor: 'rgba(0,0,0,0.16)' }} />
          ))}
        </div>
      </div>
    );
  }

  // Modern website: clean navbar with CTA, large hero, icon cards
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '12px', display: 'flex', flexDirection: 'column', gap: '0', pointerEvents: 'none' }}>

      {/* Browser chrome */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
        {['rgba(255,255,255,0.8)', 'rgba(255,255,255,0.55)', 'rgba(255,255,255,0.38)'].map((c, i) => (
          <div key={i} style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: c }} />
        ))}
        <div style={{ flex: 1, height: '10px', borderRadius: '4px', backgroundColor: 'rgba(255,255,255,0.3)', marginLeft: '6px' }} />
      </div>

      {/* Clean navbar: logo + 3 items + CTA pill */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '5px 9px', backgroundColor: 'rgba(255,255,255,0.13)', borderRadius: '7px', marginBottom: '9px' }}>
        <div style={{ width: '28px', height: '13px', borderRadius: '4px', backgroundColor: 'rgba(255,255,255,0.75)', flexShrink: 0 }} />
        <div style={{ display: 'flex', gap: '12px', marginLeft: '14px' }}>
          {[24, 30, 20].map((w, i) => (
            <div key={i} style={{ width: `${w}px`, height: '5px', borderRadius: '2px', backgroundColor: 'rgba(255,255,255,0.52)' }} />
          ))}
        </div>
        {/* CTA pill button */}
        <div style={{ marginLeft: 'auto', width: '50px', height: '17px', borderRadius: '9px', backgroundColor: 'rgba(255,255,255,0.88)', flexShrink: 0 }} />
      </div>

      {/* Hero: left-aligned, large 2-line heading */}
      <div style={{ padding: '4px 8px 8px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '5px', marginBottom: '8px' }}>
        <div style={{ width: '70%', height: '14px', borderRadius: '5px', backgroundColor: 'rgba(255,255,255,0.9)' }} />
        <div style={{ width: '54%', height: '14px', borderRadius: '5px', backgroundColor: 'rgba(255,255,255,0.72)' }} />
        <div style={{ width: '80%', height: '6px', borderRadius: '3px', backgroundColor: 'rgba(255,255,255,0.42)', marginTop: '3px' }} />
        <div style={{ width: '65%', height: '6px', borderRadius: '3px', backgroundColor: 'rgba(255,255,255,0.32)' }} />
        {/* Rounded CTA button */}
        <div style={{ width: '58px', height: '19px', borderRadius: '10px', backgroundColor: 'rgba(255,255,255,0.92)', marginTop: '6px' }} />
      </div>

      {/* Trust stats row: 3 small stat pills */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '9px' }}>
        {[48, 56, 44].map((w, i) => (
          <div key={i} style={{ width: `${w}px`, height: '13px', borderRadius: '7px', backgroundColor: 'rgba(255,255,255,0.2)' }} />
        ))}
      </div>

      {/* 3 clean service cards: icon + heading + desc */}
      <div style={{ display: 'flex', gap: '5px', flex: 1 }}>
        {[1, 2, 3].map(i => (
          <div key={i} style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.16)', borderRadius: '9px', padding: '7px' }}>
            {/* Icon square */}
            <div style={{ width: '18px', height: '18px', borderRadius: '6px', backgroundColor: 'rgba(255,255,255,0.52)', marginBottom: '6px' }} />
            <div style={{ width: '88%', height: '5px', borderRadius: '2px', backgroundColor: 'rgba(255,255,255,0.6)', marginBottom: '4px' }} />
            <div style={{ width: '72%', height: '4px', borderRadius: '2px', backgroundColor: 'rgba(255,255,255,0.32)', marginBottom: '2px' }} />
            <div style={{ width: '82%', height: '4px', borderRadius: '2px', backgroundColor: 'rgba(255,255,255,0.24)' }} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Before/After slider ─────────────────────────────────── */
type CaseData = { company: string; category: string; desc: string; metricLabel: string; metricSub: string; beforeLabel: string; afterLabel: string; metric: string; beforeGrad: string; afterGrad: string; accentColor: string; accentBg: string; accentBorder: string; icon: string };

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
    const onTouch = (e: TouchEvent) => updatePos(e.touches[0].clientX);
    const onEnd = () => setDragging(false);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('touchend', onEnd);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('touchend', onEnd);
    };
  }, [dragging, updatePos]);

  return (
    <div
      ref={containerRef}
      onMouseDown={e => { setDragging(true); updatePos(e.clientX); }}
      onTouchStart={e => { setDragging(true); updatePos(e.touches[0].clientX); }}
      style={{ position: 'relative', height: '240px', borderRadius: '14px', overflow: 'hidden', cursor: 'col-resize', userSelect: 'none', touchAction: 'none' }}
    >
      <div style={{ position: 'absolute', inset: 0, background: c.beforeGrad }}>
        <WebMockup isBefore={true} />
      </div>
      <div style={{ position: 'absolute', inset: 0, background: c.afterGrad, clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <WebMockup isBefore={false} />
      </div>
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${pos}%`, width: '2px', background: '#FFFFFF', transform: 'translateX(-50%)', boxShadow: '0 0 10px rgba(0,0,0,0.22)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '50%', left: `${pos}%`, transform: 'translate(-50%, -50%)', width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#FFFFFF', boxShadow: '0 2px 8px rgba(0,0,0,0.18), 0 6px 24px rgba(0,0,0,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 10, border: '2px solid rgba(0,0,0,0.06)' }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M4.5 3L1 7l3.5 4M9.5 3L13 7l-3.5 4" stroke="#111111" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {pos > 14 && <div style={{ position: 'absolute', bottom: '10px', left: '10px', padding: '3px 9px', borderRadius: '5px', backgroundColor: 'rgba(0,0,0,0.45)', fontFamily: "'Inter', sans-serif", fontSize: '9px', fontWeight: 700, color: '#FFFFFF', letterSpacing: '0.07em', textTransform: 'uppercase', pointerEvents: 'none' }}>{c.beforeLabel}</div>}
      {pos < 86 && <div style={{ position: 'absolute', bottom: '10px', right: '10px', padding: '3px 9px', borderRadius: '5px', backgroundColor: 'rgba(0,0,0,0.3)', fontFamily: "'Inter', sans-serif", fontSize: '9px', fontWeight: 700, color: '#FFFFFF', letterSpacing: '0.07em', textTransform: 'uppercase', pointerEvents: 'none' }}>{c.afterLabel}</div>}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: dragging ? 0 : 0.6, transition: 'opacity 0.3s', pointerEvents: 'none', fontFamily: "'Inter', sans-serif", fontSize: '10px', fontWeight: 600, color: '#FFFFFF', letterSpacing: '0.05em', textShadow: '0 1px 4px rgba(0,0,0,0.4)', marginTop: '28px' }}>{dragHint}</div>
    </div>
  );
}

/* ─── Main export ─────────────────────────────────────────── */
export default function WDTrustResults() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

  const firstCase: CaseData = { ...t.portfolio.cases[0], ...CASE_META[0] };
  const testimonials = t.socialProof.testimonials.slice(0, 2);

  return (
    <>
      <style>{`
        @keyframes wdTrustMarquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes wdTrustGrad {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @media (max-width: 900px) {
          .wd-trust-grid { grid-template-columns: 1fr !important; }
          .wd-trust-left { height: auto !important; }
          .wd-trust-right { height: auto !important; }
        }
      `}</style>

      {/* Marquee logo strip */}
      <MarqueeStrip />

      <section
        id="vysledky"
        ref={sectionRef}
        style={{ padding: '96px 24px', backgroundColor: '#FFFFFF', position: 'relative', overflow: 'hidden' }}
      >
        {/* Background orb */}
        <div style={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', width: '900px', height: '500px', background: 'radial-gradient(ellipse, rgba(255,107,0,0.04) 0%, transparent 65%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{ textAlign: 'center', marginBottom: '56px' }}
          >
            <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, letterSpacing: '-1.5px', color: '#09090B', lineHeight: 1.15, marginBottom: '14px' }}>
              Reálné výsledky.{' '}
              <span style={{ background: 'linear-gradient(90deg, #FF6B00, #FF8C00, #FFAA00, #FF6B00)', backgroundSize: '300% 300%', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', animation: 'wdTrustGrad 3.5s ease-in-out infinite', display: 'inline-block' }}>
                Spokojení klienti.
              </span>
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', color: '#6B7280', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 }}>
              Podívejte se, jak měníme weby v ziskové stroje, a co na to říkají jejich majitelé.
            </p>
          </motion.div>

          {/* 2-column grid — equal height */}
          <div
            className="wd-trust-grid"
            style={{ display: 'grid', gridTemplateColumns: '7fr 5fr', gap: '28px', alignItems: 'stretch' }}
          >

            {/* LEFT: Case study */}
            <motion.div
              className="wd-trust-left"
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                borderRadius: '24px', backgroundColor: '#FFFFFF',
                border: '1px solid rgba(0,0,0,0.08)',
                boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 8px 24px rgba(0,0,0,0.06)',
                overflow: 'hidden',
                display: 'flex', flexDirection: 'column',
                height: '100%',
              }}
            >
              {/* Slider */}
              <div style={{ padding: '16px 16px 0' }}>
                <BeforeAfterSlider c={firstCase} dragHint={t.portfolio.dragHint} />
              </div>

              {/* Body — flex grows to fill */}
              <div style={{ padding: '24px 28px 28px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '100px', backgroundColor: firstCase.accentBg, border: `1px solid ${firstCase.accentBorder}`, fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 700, color: firstCase.accentColor, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: '10px' }}>
                  {firstCase.icon} {firstCase.category}
                </span>
                <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: '20px', fontWeight: 800, color: '#09090B', marginBottom: '8px', letterSpacing: '-0.4px' }}>
                  {firstCase.company}
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#6B7280', lineHeight: 1.65, marginBottom: '14px' }}>
                  {firstCase.desc}
                </p>
                {/* Case study link */}
                <a
                  href="#portfolio"
                  onClick={(e) => { e.preventDefault(); document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' }); }}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 600, color: firstCase.accentColor, textDecoration: 'none', marginBottom: '20px' }}
                  onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.75'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
                >
                  Zobrazit případovou studii
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <div style={{ padding: '14px 18px', borderRadius: '14px', backgroundColor: firstCase.accentBg, border: `1px solid ${firstCase.accentBorder}`, display: 'flex', alignItems: 'center', gap: '16px', marginTop: 'auto' }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '36px', fontWeight: 800, color: firstCase.accentColor, letterSpacing: '-1.5px', lineHeight: 1, flexShrink: 0 }}>
                    {firstCase.metric}
                  </span>
                  <div>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 700, color: '#09090B', lineHeight: 1.3 }}>{firstCase.metricLabel}</p>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9CA3AF', lineHeight: 1.3, marginTop: '3px' }}>{firstCase.metricSub}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT: Two testimonials + trust pills */}
            <div
              className="wd-trust-right"
              style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%' }}
            >
              {testimonials.map((item, i) => (
                <motion.div
                  key={item.initials}
                  initial={{ opacity: 0, x: 24 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  style={{ position: 'relative', backgroundColor: '#FFFFFF', borderRadius: '20px', padding: '28px', boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 8px 24px rgba(0,0,0,0.06)', borderTop: '3px solid #FF6B00', overflow: 'hidden', flex: 1 }}
                >
                  {/* Bg quote mark */}
                  <span style={{ position: 'absolute', bottom: '-20px', right: '16px', fontFamily: 'Georgia, serif', fontSize: '120px', lineHeight: 1, color: '#FF6B00', opacity: 0.04, pointerEvents: 'none', userSelect: 'none' }}>"</span>

                  {/* Tag */}
                  <div style={{ marginBottom: '14px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '3px 10px', borderRadius: '100px', backgroundColor: 'rgba(255,107,0,0.08)', fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 600, color: '#FF6B00', letterSpacing: '0.3px' }}>
                      {item.tag}
                    </span>
                  </div>

                  <Stars inView={inView} delay={0.3 + i * 0.15} />

                  {/* Quote */}
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', fontWeight: 400, lineHeight: 1.75, color: '#6B7280', marginBottom: '20px' }}>
                    {item.parts.map((part, j) =>
                      ('highlight' in part && part.highlight)
                        ? <strong key={j} style={{ color: '#FF6B00', fontWeight: 700 }}>{part.text}</strong>
                        : <span key={j}>{part.text}</span>
                    )}
                  </p>

                  {/* Divider */}
                  <div style={{ height: '1px', backgroundColor: 'rgba(0,0,0,0.08)', marginBottom: '16px' }} />

                  {/* Author */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {AVATAR_PHOTOS[item.initials] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={AVATAR_PHOTOS[item.initials]}
                        alt={item.author}
                        style={{ width: '42px', height: '42px', borderRadius: '50%', flexShrink: 0, objectFit: 'cover', boxShadow: '0 2px 8px rgba(0,0,0,0.12)' }}
                      />
                    ) : (
                      <div style={{ width: '42px', height: '42px', borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 800, color: '#FFFFFF', background: 'linear-gradient(135deg, #FF6B00 0%, #FFAA5C 100%)', boxShadow: '0 4px 12px rgba(255,107,0,0.35)' }}>
                        {item.initials}
                      </div>
                    )}
                    <div>
                      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', fontWeight: 700, color: '#09090B', lineHeight: 1.3 }}>{item.author}</p>
                      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9CA3AF', marginTop: '2px' }}>{item.role}</p>
                      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#FF6B00', fontWeight: 600, marginTop: '3px' }}>{item.service}</p>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Trust pills */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.55 }}
                style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}
              >
                {t.socialProof.trustPills.map((pill, i) => (
                  <span key={i} style={{ display: 'inline-flex', alignItems: 'center', padding: '7px 16px', borderRadius: '100px', border: '1px solid rgba(0,0,0,0.08)', backgroundColor: '#F3F4F6', fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 500, color: '#374151', whiteSpace: 'nowrap', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
                    {pill}
                  </span>
                ))}
              </motion.div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
