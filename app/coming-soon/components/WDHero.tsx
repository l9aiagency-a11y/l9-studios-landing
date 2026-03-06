'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView, MotionValue } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

/* ─── Stat Count (for non-percentage values) ─────────────── */
function StatCount({
  target, suffix, label, sub, icon, delay = 0, decimals = 0,
}: {
  target: number; suffix: string; label: string; sub: string;
  icon: string; delay?: number; decimals?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [count, setCount] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const delayMs = delay * 1000;
    let start: number | null = null;
    const animDuration = 1200;
    const tick = (ts: number) => {
      if (start === null) start = ts;
      const elapsed = ts - start - delayMs;
      if (elapsed < 0) { requestAnimationFrame(tick); return; }
      const p = Math.min(elapsed / animDuration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(parseFloat((eased * target).toFixed(decimals)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView]);

  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ scale: 1.08 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', cursor: 'default' }}
    >
      <div style={{
        width: '120px', height: '120px',
        border: `2px solid ${hovered ? 'rgba(255,107,0,0.45)' : 'rgba(255,107,0,0.15)'}`,
        borderRadius: '24px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '6px',
        backgroundColor: hovered ? 'rgba(255,107,0,0.04)' : 'transparent',
        transition: 'border-color 0.3s ease, background-color 0.3s ease',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0,
          width: '32px', height: '32px',
          background: `linear-gradient(135deg, ${hovered ? 'rgba(255,107,0,0.18)' : 'rgba(255,107,0,0.08)'} 0%, transparent 100%)`,
          borderRadius: '24px 0 24px 0',
          transition: 'background 0.3s ease',
        }} />
        <span style={{ fontSize: '22px', lineHeight: 1 }}>{icon}</span>
        <span style={{
          fontFamily: "'Inter',sans-serif",
          fontSize: 'clamp(16px,1.8vw,20px)',
          fontWeight: 800,
          color: hovered ? '#FF6B00' : '#09090B',
          letterSpacing: '-0.5px',
          lineHeight: 1,
          transition: 'color 0.25s ease',
        }}>
          {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}{suffix}
        </span>
      </div>
      <motion.div
        animate={{ y: hovered ? -2 : 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}
      >
        <span style={{
          fontFamily: "'Inter',sans-serif", fontSize: '12px', fontWeight: 700,
          color: hovered ? '#FF6B00' : '#09090B',
          transition: 'color 0.25s ease',
        }}>
          {label}
        </span>
        <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '10px', color: '#6B7280', textAlign: 'center', lineHeight: 1.3 }}>
          {sub}
        </span>
      </motion.div>
    </motion.div>
  );
}

/* ─── Floating element wrapper ───────────────────────────── */
function FloatCard({
  children, style, floatDelay = 0, floatDuration = 3.5,
  scrollX, scrollY, scrollOpacity,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
  floatDelay?: number;
  floatDuration?: number;
  scrollX: MotionValue<number>;
  scrollY: MotionValue<number>;
  scrollOpacity: MotionValue<number>;
}) {
  return (
    <motion.div
      className="hidden lg:block"
      style={{ position: 'absolute', x: scrollX, y: scrollY, opacity: scrollOpacity, zIndex: 2, filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.08))', ...style }}
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        whileHover={{ scale: 1.03 }}
        transition={{ duration: floatDuration, delay: floatDelay, repeat: Infinity, ease: 'easeInOut' }}
        style={{ cursor: 'default' }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* ─── Floating UI cards ──────────────────────────────────── */
function CardWebMockup({ title, cta }: { title: string; cta: string }) {
  const lines = title.split('\n');
  return (
    <div style={{
      width: '200px', background: '#FFFFFF', borderRadius: '14px', overflow: 'hidden',
      boxShadow: '0 8px 32px rgba(0,0,0,0.1)', transform: 'rotate(-6deg)',
      border: '1px solid rgba(0,0,0,0.08)', backdropFilter: 'blur(8px)',
    }}>
      <div style={{ background: '#F3F4F6', padding: '6px 10px', display: 'flex', alignItems: 'center', gap: '4px' }}>
        {['#FF5F57', '#FFBD2E', '#28CA41'].map((c, i) => (
          <div key={i} style={{ width: '6px', height: '6px', borderRadius: '50%', background: c }} />
        ))}
        <div style={{ flex: 1, background: '#E5E7EB', borderRadius: '3px', margin: '0 8px', padding: '2px 6px', textAlign: 'center' }}>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '7.5px', color: 'rgba(0,0,0,0.4)' }}>truhlarnovanoveho.cz</span>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', padding: '7px 10px', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
        <div style={{ width: '22px', height: '8px', background: '#FF6B00', borderRadius: '2px', marginRight: 'auto' }} />
        <div style={{ display: 'flex', gap: '6px' }}>
          {[28, 24, 28].map((w, i) => (
            <div key={i} style={{ width: `${w}px`, height: '3px', background: i === 2 ? '#FF6B00' : 'rgba(0,0,0,0.12)', borderRadius: '2px' }} />
          ))}
        </div>
      </div>
      <div style={{ background: 'linear-gradient(135deg, #FFF8F0 0%, #FEF3C7 100%)', padding: '10px 11px 9px' }}>
        <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '8px', fontWeight: 700, color: '#09090B', lineHeight: 1.35, marginBottom: '5px' }}>
          {lines[0]}<br />{lines[1] ?? ''}
        </div>
        <div style={{ width: '78%', height: '2.5px', background: 'rgba(0,0,0,0.1)', borderRadius: '2px', marginBottom: '2px' }} />
        <div style={{ width: '56%', height: '2.5px', background: 'rgba(0,0,0,0.07)', borderRadius: '2px', marginBottom: '8px' }} />
        <div style={{ display: 'inline-flex', background: '#FF6B00', borderRadius: '3px', padding: '4px 8px', gap: '3px', alignItems: 'center' }}>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '6.5px', fontWeight: 600, color: '#fff' }}>{cta}</span>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '4px', padding: '8px 10px 10px' }}>
        {[['#FF6B00', 'Kuchyně'], ['#3B82F6', 'Obývák'], ['#22C55E', 'Ložnice']].map(([color, label], i) => (
          <div key={i} style={{ flex: 1, background: 'rgba(0,0,0,0.03)', borderRadius: '5px', padding: '5px 4px', border: '1px solid rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '14px', height: '14px', background: color as string, borderRadius: '4px', opacity: 0.85 }} />
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '6.5px', color: '#6B7280', fontWeight: 500 }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CardPageSpeed({ performance }: { performance: string }) {
  const r = 32, circ = 2 * Math.PI * r;
  return (
    <div style={{
      width: '142px', background: '#FFFFFF', borderRadius: '20px',
      padding: '13px 12px 11px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
      transform: 'rotate(4deg)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px',
      border: '1px solid rgba(0,0,0,0.08)', backdropFilter: 'blur(8px)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '2px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5px', width: '10px', height: '10px', flexShrink: 0 }}>
          <div style={{ background: '#4285F4', borderRadius: '1.5px' }} />
          <div style={{ background: '#EA4335', borderRadius: '1.5px' }} />
          <div style={{ background: '#34A853', borderRadius: '1.5px' }} />
          <div style={{ background: '#FBBC04', borderRadius: '1.5px' }} />
        </div>
        <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '8px', fontWeight: 600, color: '#6B7280' }}>PageSpeed Insights</span>
      </div>
      <svg width="80" height="80" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r={r} fill="none" stroke="#F0FDF4" strokeWidth="6" />
        <circle cx="40" cy="40" r={r} fill="none" stroke="#22C55E" strokeWidth="6"
          strokeDasharray={`${circ * 0.98} ${circ * 0.02}`}
          strokeLinecap="round" transform="rotate(-90 40 40)"
        />
        <text x="40" y="36" textAnchor="middle" fontSize="20" fontWeight="700" fill="#09090B" fontFamily="Inter,sans-serif">98</text>
        <text x="40" y="49" textAnchor="middle" fontSize="9" fill="#9CA3AF" fontFamily="Inter,sans-serif">/ 100</text>
      </svg>
      <div style={{ background: '#ECFDF5', borderRadius: '100px', padding: '3px 10px', display: 'flex', alignItems: 'center', gap: '4px' }}>
        <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#22C55E' }} />
        <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '9px', fontWeight: 600, color: '#15803D' }}>{performance}</span>
      </div>
      <div style={{ display: 'flex', gap: '8px', marginTop: '2px' }}>
        {[['SEO', '100', '#3B82F6'], ['Perf', '98', '#22C55E'], ['Best', '95', '#F59E0B']].map(([label, val, color]) => (
          <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1px' }}>
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '10px', fontWeight: 700, color: color as string }}>{val}</span>
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '7px', color: '#9CA3AF' }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CardChat({ clientMsg, replyMsg, name, now }: { clientMsg: string; replyMsg: string; name: string; now: string }) {
  return (
    <div style={{
      width: '248px', background: '#FFFFFF', borderRadius: '20px',
      padding: '11px 13px 13px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
      transform: 'rotate(-3deg)', border: '1px solid rgba(0,0,0,0.08)', backdropFilter: 'blur(8px)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', paddingBottom: '9px', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(0,0,0,0.06)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '10px', fontWeight: 700, color: '#6B7280' }}>MK</span>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '11px', fontWeight: 700, color: '#09090B' }}>{name}</div>
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '9px', color: '#9CA3AF' }}>{now}</div>
        </div>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22C55E', flexShrink: 0 }} />
      </div>
      <div style={{ display: 'flex', gap: '6px', marginBottom: '7px', alignItems: 'flex-end' }}>
        <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'rgba(0,0,0,0.06)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '8px', fontWeight: 700, color: '#6B7280' }}>MK</span>
        </div>
        <div style={{ background: 'rgba(0,0,0,0.05)', borderRadius: '14px 14px 14px 4px', padding: '7px 10px', maxWidth: '172px' }}>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '10.5px', color: '#374151', lineHeight: 1.4 }}>{clientMsg}</span>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px', alignItems: 'flex-end' }}>
        <div style={{ background: '#FF6B00', borderRadius: '14px 14px 4px 14px', padding: '7px 10px', maxWidth: '165px' }}>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '10.5px', color: '#fff', lineHeight: 1.4 }}>{replyMsg}</span>
        </div>
        <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: '#FF6B00', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '8px', fontWeight: 700, color: '#fff' }}>L9</span>
        </div>
      </div>
    </div>
  );
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="#FF6B00">
      <path d="M8 1.5L9.9 5.85L14.56 6.2L11.16 9.23L12.18 13.84L8 11.4L3.82 13.84L4.84 9.23L1.44 6.2L6.1 5.85Z" />
    </svg>
  );
}

function CardStars({ header, reviewText, name, role }: { header: string; reviewText: string; name: string; role: string }) {
  return (
    <div style={{
      width: '192px', background: '#FFFFFF', borderRadius: '18px',
      padding: '13px 15px 14px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
      transform: 'rotate(5deg)', border: '1px solid rgba(0,0,0,0.08)', backdropFilter: 'blur(8px)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5px', width: '12px', height: '12px', flexShrink: 0 }}>
          <div style={{ background: '#4285F4', borderRadius: '2px' }} />
          <div style={{ background: '#EA4335', borderRadius: '2px' }} />
          <div style={{ background: '#34A853', borderRadius: '2px' }} />
          <div style={{ background: '#FBBC04', borderRadius: '2px' }} />
        </div>
        <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '10px', fontWeight: 600, color: '#6B7280' }}>{header}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
        <div style={{ display: 'flex', gap: '2px' }}>
          {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
        </div>
        <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '11px', fontWeight: 700, color: '#09090B' }}>5.0</span>
      </div>
      <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '10px', color: '#6B7280', fontStyle: 'italic', lineHeight: 1.5, marginBottom: '10px' }}>
        {reviewText}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
        <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'linear-gradient(135deg, #FF6B00, #FF8A3D)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '8px', fontWeight: 700, color: '#fff' }}>PN</span>
        </div>
        <div>
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '10px', fontWeight: 600, color: '#09090B' }}>{name}</div>
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '8px', color: '#9CA3AF' }}>{role}</div>
        </div>
      </div>
    </div>
  );
}

function CardCode({ comment }: { comment: string }) {
  return (
    <div style={{
      width: '212px', background: '#1E1E2E', borderRadius: '14px', overflow: 'hidden',
      boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
      transform: 'rotate(-4deg)', border: '1px solid rgba(0,0,0,0.12)',
    }}>
      <div style={{ background: 'rgba(255,255,255,0.04)', padding: '7px 10px 0', display: 'flex', alignItems: 'center', gap: '6px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        {['#FF5F57', '#FFBD2E', '#28CA41'].map((c, i) => (
          <div key={i} style={{ width: '7px', height: '7px', borderRadius: '50%', background: c }} />
        ))}
        <div style={{ marginLeft: '6px', background: '#27272A', borderRadius: '5px 5px 0 0', padding: '3px 10px', display: 'flex', gap: '5px', alignItems: 'center', border: '1px solid rgba(255,255,255,0.08)', borderBottom: 'none', marginBottom: '-1px' }}>
          <div style={{ width: '7px', height: '7px', background: '#60A5FA', borderRadius: '1px' }} />
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '8px', color: '#A1A1AA' }}>deploy.ts</span>
        </div>
      </div>
      <div style={{ padding: '10px 0 13px', display: 'flex', background: '#18181B' }}>
        <div style={{ padding: '0 8px', display: 'flex', flexDirection: 'column', borderRight: '1px solid rgba(255,255,255,0.08)', marginRight: '10px', minWidth: '22px' }}>
          {[1, 2, 3].map(n => (
            <div key={n} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '11px', lineHeight: '2.0', color: '#CBD5E1', textAlign: 'right' }}>{n}</div>
          ))}
        </div>
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '11px', lineHeight: '2.0', paddingRight: '14px' }}>
          <div>
            <span style={{ color: '#FF7B72' }}>const</span>{' '}
            <span style={{ color: '#79C0FF' }}>web</span>{' '}
            <span style={{ color: '#E6EDF3' }}>=</span>{' '}
            <span style={{ color: '#D2A8FF' }}>deploy</span>
            <span style={{ color: '#E6EDF3' }}>()</span>
          </div>
          <div><span style={{ color: '#8B949E' }}>{comment}</span></div>
          <div>
            <span style={{ color: '#FF8C00' }}>PageSpeed</span>
            <span style={{ color: '#E6EDF3' }}>: </span>
            <span style={{ color: '#3FB950' }}>98</span>
            <span style={{ color: '#E6EDF3' }}>/100</span>
            <span style={{ color: '#71717A', animation: 'wdCursor 1s step-start infinite' }}>▌</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CardAnalytics({ traffic, trafficSub, trafficVs, months }: {
  traffic: string; trafficSub: string; trafficVs: string; months: readonly string[];
}) {
  const pts: [number, number][] = [[0, 42], [27, 36], [54, 28], [81, 19], [108, 12], [135, 6], [162, 2]];
  const linePath = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ');
  const areaPath = linePath + ' L162,46 L0,46 Z';
  return (
    <div style={{
      width: '202px', background: '#FFFFFF', borderRadius: '18px',
      padding: '13px 14px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
      transform: 'rotate(3deg)', border: '1px solid rgba(0,0,0,0.08)', backdropFilter: 'blur(8px)',
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '10px' }}>
        <div>
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '11px', fontWeight: 700, color: '#09090B', lineHeight: 1.2 }}>{traffic}</div>
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '9px', color: '#9CA3AF', marginTop: '1px' }}>Google Analytics</div>
        </div>
        <div style={{ background: '#F0FDF4', borderRadius: '6px', padding: '3px 7px' }}>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '10px', fontWeight: 700, color: '#16A34A' }}>+180% ↑</span>
        </div>
      </div>
      <svg width="174" height="46" viewBox="0 0 174 46" style={{ display: 'block', marginBottom: '5px' }}>
        <defs>
          <linearGradient id="wdChartGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22C55E" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={linePath} stroke="#22C55E" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={areaPath} fill="url(#wdChartGrad)" />
        {pts.map(([x, y], i) => (
          i < pts.length - 1
            ? <circle key={i} cx={x} cy={y} r="2.5" fill="#22C55E" />
            : <circle key={i} cx={x} cy={y} r="4" fill="#fff" stroke="#22C55E" strokeWidth="2.5" />
        ))}
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '9px' }}>
        {months.map((m, i) => (
          <span key={i} style={{ fontFamily: "'Inter',sans-serif", fontSize: '7.5px', color: '#9CA3AF' }}>{m}</span>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '3px' }}>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '19px', fontWeight: 700, color: '#09090B', letterSpacing: '-0.5px' }}>12.4k</span>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '9px', color: '#9CA3AF' }}>{trafficSub}</span>
        </div>
        <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '8px', color: '#9CA3AF' }}>{trafficVs}</span>
      </div>
    </div>
  );
}

function CardMobile() {
  return (
    <div style={{
      width: '68px', height: '126px', background: '#FFFFFF', borderRadius: '16px',
      border: '2.5px solid rgba(0,0,0,0.08)',
      boxShadow: '0 8px 32px rgba(0,0,0,0.1)', transform: 'rotate(8deg)',
      display: 'flex', flexDirection: 'column', overflow: 'hidden',
      backdropFilter: 'blur(8px)',
    }}>
      <div style={{ background: '#F3F4F6', padding: '4px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '6px', fontWeight: 600, color: 'rgba(0,0,0,0.6)' }}>14:32</span>
        <div style={{ display: 'flex', gap: '2px', alignItems: 'center' }}>
          <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(0,0,0,0.3)' }} />
          <div style={{ width: '6px', height: '4px', background: 'rgba(0,0,0,0.3)', borderRadius: '1px' }} />
        </div>
      </div>
      <div style={{ background: 'linear-gradient(135deg, #FFF8F0, #FEF3C7)', padding: '7px 7px 6px', flex: 1 }}>
        <div style={{ width: '45px', height: '6px', background: 'rgba(0,0,0,0.15)', borderRadius: '2px', marginBottom: '4px' }} />
        <div style={{ width: '36px', height: '4px', background: 'rgba(0,0,0,0.09)', borderRadius: '2px', marginBottom: '4px' }} />
        <div style={{ width: '36px', height: '4px', background: 'rgba(0,0,0,0.09)', borderRadius: '2px', marginBottom: '7px' }} />
        <div style={{ background: '#FF6B00', borderRadius: '3px', padding: '3px 6px', display: 'inline-block' }}>
          <div style={{ width: '24px', height: '3px', background: 'rgba(255,255,255,0.8)', borderRadius: '1.5px' }} />
        </div>
      </div>
      <div style={{ padding: '6px 7px 8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ height: '3px', background: 'rgba(0,0,0,0.08)', borderRadius: '2px', width: '88%' }} />
        <div style={{ height: '3px', background: 'rgba(0,0,0,0.08)', borderRadius: '2px', width: '70%' }} />
        <div style={{ display: 'flex', gap: '3px', marginTop: '2px' }}>
          {[0, 1].map(i => (
            <div key={i} style={{ flex: 1, height: '16px', background: 'rgba(0,0,0,0.03)', borderRadius: '3px', border: '1px solid rgba(0,0,0,0.08)' }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function CardInquiry({ label, tag, person }: { label: string; tag: string; person: string }) {
  return (
    <div style={{
      width: '236px', background: '#FFFFFF', borderRadius: '100px',
      padding: '8px 16px 8px 9px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
      transform: 'rotate(-1.5deg)', display: 'flex', alignItems: 'center', gap: '9px',
      border: '1px solid rgba(0,0,0,0.08)', backdropFilter: 'blur(8px)',
    }}>
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <div style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'linear-gradient(135deg, #374151, #6B7280)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '11px', fontWeight: 700, color: '#fff' }}>JD</span>
        </div>
        <div style={{ position: 'absolute', bottom: '0', right: '0', width: '11px', height: '11px', borderRadius: '50%', background: '#22C55E', border: '2px solid #FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'absolute', inset: '-3px', borderRadius: '50%', background: '#22C55E', opacity: 0.25, animation: 'wdDotPulse 2s ease-in-out infinite' }} />
        </div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '2px' }}>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '12px', fontWeight: 700, color: '#09090B' }}>{label}</span>
          <span style={{ background: 'rgba(255,107,0,0.15)', borderRadius: '4px', padding: '1px 5px', fontFamily: "'Inter',sans-serif", fontSize: '8px', fontWeight: 600, color: '#FF6B00' }}>{tag}</span>
        </div>
        <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '10px', color: '#9CA3AF' }}>
          {person}
        </div>
      </div>
    </div>
  );
}

/* ─── Primary CTA ────────────────────────────────────────── */
function PrimaryButton({ label }: { label: string }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      onClick={() => document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' })}
      style={{
        background: hov ? '#FF8A3D' : '#FF6B00',
        border: 'none', borderRadius: '100px', padding: '14px 30px',
        fontFamily: "'Inter',sans-serif", fontSize: '15px', fontWeight: 600,
        color: '#fff', cursor: 'pointer', whiteSpace: 'nowrap', letterSpacing: '0.2px',
        boxShadow: hov
          ? '0 0 0 4px rgba(255,107,0,0.15), 0 8px 32px rgba(255,107,0,0.45)'
          : '0 0 0 1px rgba(255,107,0,0.15), 0 4px 16px rgba(255,107,0,0.3)',
        transform: hov ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'all 0.22s ease',
      }}
    >
      {label}
    </button>
  );
}

/* ─── Main hero ──────────────────────────────────────────── */
export default function WDHero() {
  const { t } = useLanguage();
  const c = t.hero.card;
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const xLeftUp   = useTransform(scrollYProgress, [0, 0.4], [0, -400]);
  const yLeftUp   = useTransform(scrollYProgress, [0, 0.4], [0, -220]);
  const xRightUp  = useTransform(scrollYProgress, [0, 0.4], [0,  400]);
  const yRightUp  = useTransform(scrollYProgress, [0, 0.4], [0, -220]);
  const xLeft     = useTransform(scrollYProgress, [0, 0.4], [0, -480]);
  const xRight    = useTransform(scrollYProgress, [0, 0.4], [0,  480]);
  const xLeftDn   = useTransform(scrollYProgress, [0, 0.4], [0, -350]);
  const yLeftDn   = useTransform(scrollYProgress, [0, 0.4], [0,  240]);
  const xRightDn  = useTransform(scrollYProgress, [0, 0.4], [0,  350]);
  const yRightDn  = useTransform(scrollYProgress, [0, 0.4], [0,  240]);
  const xPhoneR   = useTransform(scrollYProgress, [0, 0.4], [0,  140]);
  const xFormL    = useTransform(scrollYProgress, [0, 0.4], [0, -160]);
  const yFormDn   = useTransform(scrollYProgress, [0, 0.4], [0,  260]);
  const yZero     = useTransform(scrollYProgress, [0, 0.4], [0,    0]);

  const opacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="wd-hero-section"
      style={{
        position: 'relative', backgroundColor: '#FFFFFF', overflow: 'hidden',
        paddingTop: 'calc(64px + clamp(16px, 2vh, 32px))', paddingBottom: '220px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <style>{`
        @keyframes wdPulse    { 0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(255,255,255,.6)} 50%{opacity:.7;box-shadow:0 0 0 4px rgba(255,255,255,0)} }
        @keyframes wdGrad     { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
        @keyframes wdDotPulse { 0%,100%{transform:scale(1);opacity:0.3} 50%{transform:scale(2.2);opacity:0} }
        @keyframes wdCursor   { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes wdRingPulse{ 0%{stroke-width:12;opacity:0.15} 100%{stroke-width:28;opacity:0} }
        @media (max-width: 640px) {
          .wd-hero-section {
            padding-bottom: 32px !important;
            justify-content: flex-start !important;
            padding-top: calc(64px + 32px) !important;
            min-height: auto !important;
          }
          .wd-hero-stats {
            position: relative !important;
            bottom: auto !important;
            left: auto !important;
            transform: none !important;
            margin-top: 32px;
            display: grid !important;
            grid-template-columns: 1fr 1fr;
            gap: 12px !important;
            padding: 16px !important;
            width: 100% !important;
            max-width: 360px !important;
            border-top: none !important;
          }
        }
      `}</style>

      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.08) 1px, transparent 1px)',
        backgroundSize: '28px 28px', opacity: 1,
      }} />
      <div style={{
        position: 'absolute', top: '-200px', right: '-200px',
        width: '700px', height: '700px', borderRadius: '50%',
        background: '#FF6B00', opacity: 0.04, filter: 'blur(140px)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      {/* Floating cards — Left side */}
      <FloatCard style={{ top: '10%', left: '3%', maxWidth: '260px', opacity: 0.9 }} floatDelay={1.2} floatDuration={3.8} scrollX={xLeftUp} scrollY={yLeftUp} scrollOpacity={opacity}>
        <CardChat clientMsg={c.chatClient} replyMsg={c.chatReply} name={c.chatName} now={c.now} />
      </FloatCard>
      <FloatCard style={{ top: '42%', left: '2%', maxWidth: '240px', opacity: 0.9 }} floatDelay={1.5} floatDuration={4.4} scrollX={xLeftDn} scrollY={yLeftDn} scrollOpacity={opacity}>
        <CardCode comment={c.codeDeployed} />
      </FloatCard>
      <FloatCard style={{ top: '65%', left: '3%', maxWidth: '240px', opacity: 0.9 }} floatDelay={0.3} floatDuration={3.9} scrollX={xFormL} scrollY={yFormDn} scrollOpacity={opacity}>
        <CardInquiry label={c.inquiry} tag={c.inquiryTag} person={c.janDvorak} />
      </FloatCard>

      {/* Floating cards — Right side */}
      <FloatCard style={{ top: '10%', right: '6%', opacity: 0.9 }} floatDelay={0.7} floatDuration={4.3} scrollX={xRightUp} scrollY={yRightUp} scrollOpacity={opacity}>
        <CardPageSpeed performance={c.performance} />
      </FloatCard>
      <FloatCard style={{ top: '32%', right: '5%', opacity: 0.9 }} floatDelay={0.4} floatDuration={4.1} scrollX={xRight} scrollY={yZero} scrollOpacity={opacity}>
        <CardStars header={c.reviewHeader} reviewText={c.reviewText} name={c.reviewName} role={c.reviewRole} />
      </FloatCard>
      <FloatCard style={{ top: '56%', right: '6%', opacity: 0.9 }} floatDelay={0.9} floatDuration={3.6} scrollX={xRightDn} scrollY={yRightDn} scrollOpacity={opacity}>
        <CardAnalytics traffic={c.traffic} trafficSub={c.trafficSub} trafficVs={c.trafficVs} months={c.months} />
      </FloatCard>

      {/* Removed: WebMockup and Mobile cards — redundant with repositioned layout */}

      {/* Headline content */}
      <div style={{
        position: 'relative', zIndex: 10,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        textAlign: 'center', padding: '0 24px', maxWidth: '720px', width: '100%',
      }}>
        <motion.p
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
          style={{
            fontFamily: "'Inter',sans-serif", fontSize: 'clamp(13px,1.2vw,15px)',
            color: '#6B7280', lineHeight: 1.6, maxWidth: '460px', marginBottom: '14px',
            letterSpacing: '0.1px',
          }}
        >
          {t.hero.eyebrow}{' '}
          <span style={{ color: '#9CA3AF' }}>{t.hero.eyebrowSub}</span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'Inter',sans-serif", fontWeight: 700,
            fontSize: 'clamp(36px,5vw,64px)', lineHeight: 1.1,
            letterSpacing: '-2px', color: '#09090B', marginBottom: '32px',
          }}
        >
          {t.hero.h1line1}<br />
          {t.hero.h1line2}<br />
          <span style={{
            backgroundImage: 'linear-gradient(270deg,#FF6B00 0%,#E8450A 25%,#FF8A3D 50%,#FF4500 75%,#FF6B00 100%)',
            backgroundSize: '300% 100%',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            animation: 'wdGrad 3.5s ease-in-out infinite',
          }}>
            {t.hero.h1line3}
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35, ease: 'easeOut' }}
          style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}
        >
          <PrimaryButton label={t.hero.ctaPrimary} />
          <a
            href="#problem"
            onClick={e => { e.preventDefault(); document.querySelector('#problem')?.scrollIntoView({ behavior: 'smooth' }); }}
            style={{ fontFamily: "'Inter',sans-serif", fontSize: '14px', fontWeight: 500, color: '#6B7280', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#09090B')}
            onMouseLeave={e => (e.currentTarget.style.color = '#6B7280')}
          >
            {t.hero.ctaSecondary}
          </a>
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="wd-hero-stats"
        style={{
          position: 'absolute', bottom: '0px',
          left: '50%', transform: 'translateX(-50%)',
          zIndex: 10, width: '100%', maxWidth: '640px',
          padding: '20px 24px 24px',
          borderTop: '1px solid rgba(0,0,0,0.08)',
          display: 'flex', justifyContent: 'center', gap: '28px', flexWrap: 'wrap',
        }}
      >
        <StatCount target={100} suffix="%" label={t.hero.stats[0].label} sub={t.hero.stats[0].sub} icon="🔒" delay={0} />
        <StatCount target={14}  suffix=" dní" label={t.hero.stats[1].label} sub={t.hero.stats[1].sub} icon="⚡" delay={0.15} />
        <StatCount target={95}  suffix="+" label={t.hero.stats[2].label} sub={t.hero.stats[2].sub} icon="🚀" delay={0.3} />
        <StatCount target={2} suffix="+ let" label={t.hero.stats[3].label} sub={t.hero.stats[3].sub} icon="✅" delay={0.45} />
      </motion.div>
    </section>
  );
}
