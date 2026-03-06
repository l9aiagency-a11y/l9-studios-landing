'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

/* ─── Types ─────────────────────────────────────────────────── */
type BulletItem = { text: string; bad?: boolean };

/* ─── Animated bullet row ─────────────────────────────────────── */
function Bullet({ text, bad, itemIndex, visible }: BulletItem & { itemIndex: number; visible: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
      transition={{
        duration: 0.32,
        delay: visible ? itemIndex * 0.07 : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}
    >
      <div style={{
        width: '16px', height: '16px', borderRadius: '50%', flexShrink: 0, marginTop: '1px',
        background: bad ? '#FEE2E2' : '#DCFCE7',
        border: bad ? '1px solid #FECACA' : '1px solid #86EFAC',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {bad ? (
          <svg width="7" height="7" viewBox="0 0 8 8" fill="none">
            <path d="M1.5 1.5l5 5M6.5 1.5l-5 5" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        ) : (
          <svg width="8" height="8" viewBox="0 0 9 9" fill="none">
            <path d="M1.5 4.5l2.3 2.3L7.5 2" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>
      <span style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: '13px', fontWeight: 500,
        color: bad ? '#B91C1C' : '#15803D',
        lineHeight: 1.6,
      }}>
        {text}
      </span>
    </motion.div>
  );
}

/* ─── Animated stat counter ──────────────────────────────────── */
function AnimatedCounter({
  from, to, suffix, inView,
}: { from: number; to: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1200;
    let raf: number;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(from + (to - from) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setCount(to);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, from, to]);

  return <>{count}{suffix}</>;
}

/* ─── Card ───────────────────────────────────────────────────── */
interface CardProps {
  index: number;
  icon: string;
  iconBg: string;
  iconBorder: string;
  badge: string;
  badgeBg: string;
  badgeColor: string;
  badgeBorder?: string;
  accent: string;
  title: string;
  bullets: BulletItem[];
  footerText: string;
  footerColor: string;
  borderColor: string;
  bgColor: string;
  shadowColor: string;
  inView: boolean;
  isOpen: boolean;
  isDimmed: boolean;
  onToggle: () => void;
}

function Card({
  index, icon, iconBg, iconBorder, badge, badgeBg, badgeColor, badgeBorder,
  accent, title, bullets, footerText, footerColor,
  borderColor, bgColor, shadowColor, inView, isOpen, isDimmed, onToggle,
}: CardProps) {
  const [hovered, setHovered] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    /* Outer: handles scroll-spy dimming */
    <motion.div
      animate={{ opacity: isDimmed ? 0.42 : 1, scale: isDimmed ? 0.985 : 1 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
    >
      {/* Inner: handles entrance animation */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={handleMouseMove}
      >
        <div
          onClick={onToggle}
          style={{
            borderRadius: '20px',
            backgroundColor: bgColor,
            border: `1.5px solid ${isOpen || hovered ? borderColor : borderColor + '88'}`,
            boxShadow: isOpen || hovered
              ? `0 16px 48px ${shadowColor}, 0 4px 16px rgba(0,0,0,0.06)`
              : `0 4px 20px ${shadowColor}55, 0 1px 4px rgba(0,0,0,0.04)`,
            padding: '24px 28px',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            overflow: 'hidden',
            transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
            cursor: 'pointer',
            userSelect: 'none',
          }}
        >
          {/* Spotlight cursor glow */}
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '20px',
            background: hovered
              ? `radial-gradient(circle 200px at ${mouse.x}px ${mouse.y}px, rgba(255,107,0,0.09) 0%, transparent 70%)`
              : 'none',
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.3s ease',
            pointerEvents: 'none', zIndex: 0,
          }} />

          {/* Top accent stripe */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '2.5px',
            background: accent,
            opacity: isOpen || hovered ? 1 : 0.45,
            transition: 'opacity 0.25s ease',
            zIndex: 1,
          }} />

          {/* Watermark — framer fade-in */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: inView ? (isOpen || hovered ? 0.07 : 0.03) : 0 }}
            transition={{ duration: 0.6, delay: index * 0.18, ease: 'easeOut' }}
            style={{
              position: 'absolute', bottom: '-12px', right: '-6px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '80px', fontWeight: 900, lineHeight: 1,
              color: borderColor,
              userSelect: 'none', pointerEvents: 'none', zIndex: 0,
            }}
          >
            {index === 0 ? '01' : '02'}
          </motion.div>

          {/* All content above overlays */}
          <div style={{ position: 'relative', zIndex: 1 }}>

            {/* Header row: badge + icon + toggle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{
                display: 'inline-block',
                padding: '4px 11px',
                borderRadius: '100px',
                backgroundColor: badgeBg,
                border: badgeBorder ? `1px solid ${badgeBorder}` : 'none',
                fontFamily: "'Inter', sans-serif",
                fontSize: '10px', fontWeight: 700,
                color: badgeColor, letterSpacing: '0.07em',
                textTransform: 'uppercase' as const,
                flexShrink: 0,
              }}>
                {badge}
              </span>
              <div style={{ flex: 1 }} />
              <div style={{
                width: '36px', height: '36px', borderRadius: '11px',
                backgroundColor: iconBg,
                border: `1px solid ${iconBorder}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '18px', flexShrink: 0,
              }}>
                {icon}
              </div>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                style={{ color: borderColor, opacity: 0.7, flexShrink: 0 }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </motion.div>
            </div>

            {/* Title */}
            <h3 style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(17px, 2vw, 21px)',
              fontWeight: 800,
              color: '#111827',
              lineHeight: 1.2,
              letterSpacing: '-0.4px',
              margin: '16px 0 0',
            }}>
              {title}
            </h3>

            {/* Collapsible content */}
            <motion.div
              initial={false}
              animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <div style={{ paddingTop: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {bullets.map((b, i) => (
                    <Bullet key={i} {...b} itemIndex={i} visible={isOpen} />
                  ))}
                </div>
                <div style={{
                  marginTop: '24px',
                  paddingTop: '18px',
                  borderTop: `1px solid ${borderColor}44`,
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '13px',
                  color: footerColor,
                  fontWeight: 600,
                  lineHeight: 1.5,
                }}>
                  {footerText}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Card visual style (non-translated) ─────────────────────── */
const CARD_STYLE = [
  {
    index: 0, icon: '⚡',
    iconBg: 'rgba(245,158,11,0.1)', iconBorder: 'rgba(245,158,11,0.25)',
    badgeBg: 'rgba(245,158,11,0.1)', badgeColor: '#B45309', badgeBorder: 'rgba(245,158,11,0.3)',
    accent: 'linear-gradient(90deg, #F59E0B, #FBBF24, #F59E0B)',
    footerColor: '#B45309', borderColor: '#F59E0B', bgColor: '#FFFBEB', shadowColor: 'rgba(245,158,11,0.15)',
  },
  {
    index: 1, icon: '🔒',
    iconBg: 'rgba(59,130,246,0.1)', iconBorder: 'rgba(59,130,246,0.25)',
    badgeBg: '#FF6B00', badgeColor: '#FFFFFF', badgeBorder: undefined,
    accent: 'linear-gradient(90deg, #FF6B00, #FFAA00, #FF6B00)',
    footerColor: '#FF6B00', borderColor: '#FF6B00', bgColor: '#FFF8F0', shadowColor: 'rgba(255,107,0,0.12)',
  },
];

/* ─── Score targets (constant, not translated) ────────────────── */
const SCORE_TARGETS = [94, 98, 95, 100];
const VITAL_VALS = ['0.8 s', '42 ms', '0.02', '0.6 s'];

function PageSpeedDashboard({ inView }: { inView: boolean }) {
  const { t } = useLanguage();
  const dash = t.cleanCode.dashboard;
  const [scores, setScores] = useState([0, 0, 0, 0]);
  const [vitalsVisible, setVitalsVisible] = useState(false);
  const [hoveredVital, setHoveredVital] = useState<number | null>(null);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  useEffect(() => {
    if (!inView) return;
    const targets = SCORE_TARGETS;
    const start = performance.now();
    const duration = 1500;
    let rafId: number;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setScores(targets.map(tgt => Math.round(tgt * eased)));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setScores(targets);
        setTimeout(() => setVitalsVisible(true), 300);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView]);

  const mainR = 40;
  const mainCirc = 2 * Math.PI * mainR;
  const mainDash = (scores[0] / 100) * mainCirc;

  return (
    <div style={{
      borderRadius: '20px',
      overflow: 'hidden',
      background: 'linear-gradient(160deg, #0D1521 0%, #0A1628 55%, #0D1E30 100%)',
      border: '1px solid rgba(255,255,255,0.08)',
      boxShadow: '0 32px 80px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.05)',
      fontFamily: "'Inter', sans-serif",
      height: '100%',
      position: 'relative',
    }}>

      {/* Ambient glow behind main score */}
      <div style={{
        position: 'absolute',
        top: '80px', left: '50%', transform: 'translateX(-50%)',
        width: '260px', height: '260px',
        background: 'radial-gradient(circle, rgba(34,197,94,0.1) 0%, transparent 65%)',
        pointerEvents: 'none', zIndex: 0,
        transition: 'background 0.3s',
      }} />

      {/* Chrome bar */}
      <div style={{
        background: 'rgba(255,255,255,0.03)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '9px 14px',
        display: 'flex', alignItems: 'center', gap: '10px',
        position: 'relative', zIndex: 1,
      }}>
        <div style={{ display: 'flex', gap: '5px' }}>
          {['#FF5F57', '#FFBD2E', '#28CA42'].map(c => (
            <div key={c} style={{ width: '10px', height: '10px', borderRadius: '50%', background: c }} />
          ))}
        </div>
        <div style={{
          flex: 1,
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '7px', padding: '4px 10px',
          display: 'flex', alignItems: 'center', gap: '6px',
        }}>
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
          <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', fontFamily: "'JetBrains Mono', monospace" }}>pagespeed.web.dev/vasweb.cz</span>
        </div>
        <div style={{ padding: '3px 8px', borderRadius: '5px', background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.28)', fontSize: '8px', color: '#22C55E', fontWeight: 800, letterSpacing: '0.1em' }}>
          LIVE
        </div>
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>

        {/* ── Main score hero ── */}
        <div style={{ padding: '14px 16px 10px' }}>

          <div style={{ fontSize: '8px', fontWeight: 600, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.12em', textTransform: 'uppercase' as const, textAlign: 'center', marginBottom: '14px' }}>
            {dash.scoreLabels[0]} · Mobile
          </div>

          {/* Horizontal: big ring left, secondary scores right */}
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>

            {/* Left: main ring */}
            <div style={{ flexShrink: 0, position: 'relative' }}>
              <div style={{
                position: 'absolute', inset: '-12px',
                borderRadius: '50%',
                background: `radial-gradient(circle, rgba(34,197,94,${scores[0] > 0 ? 0.18 : 0}) 0%, transparent 60%)`,
                filter: 'blur(8px)',
                transition: 'background 0.08s',
                pointerEvents: 'none',
              }} />
              <svg width="108" height="108" style={{ transform: 'rotate(-90deg)', display: 'block', overflow: 'visible' }}>
                <defs>
                  <linearGradient id="psGrad" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4ADE80" />
                    <stop offset="100%" stopColor="#16A34A" />
                  </linearGradient>
                  <filter id="psGlow">
                    <feGaussianBlur stdDeviation="2" result="blur" />
                    <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                  </filter>
                </defs>
                <circle cx="54" cy="54" r={mainR} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="9" />
                <circle
                  cx="54" cy="54" r={mainR} fill="none"
                  stroke="url(#psGrad)" strokeWidth="9"
                  strokeDasharray={`${mainDash} ${mainCirc}`}
                  strokeLinecap="round"
                  filter="url(#psGlow)"
                  style={{ transition: 'stroke-dasharray 0.04s linear' }}
                />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1px' }}>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '32px', fontWeight: 900, lineHeight: 1, letterSpacing: '-2px',
                  color: scores[0] >= 90 ? '#4ADE80' : '#F59E0B',
                }}>{scores[0]}</span>
                <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.35)', fontWeight: 600 }}>{dash.scoreLabels[0]}</span>
              </div>
            </div>

            {/* Vertical divider */}
            <div style={{ width: '1px', alignSelf: 'stretch', background: 'rgba(255,255,255,0.07)', flexShrink: 0 }} />

            {/* Right: ✓ badge + 3 secondary scores */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '4px 10px', borderRadius: '100px', background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)', alignSelf: 'flex-start' }}>
                <svg width="8" height="8" viewBox="0 0 9 9" fill="none"><path d="M1.5 4.5l2.3 2.3L7.5 2" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <span style={{ fontSize: '8px', color: '#22C55E', fontWeight: 700 }}>{dash.allTestsOk}</span>
              </div>

              {dash.scoreLabels.slice(1).map((label, i) => {
                const s = scores[i + 1];
                const sr = 15;
                const sc = 2 * Math.PI * sr;
                const sd = (s / 100) * sc;
                const col = s >= 90 ? '#22C55E' : '#F59E0B';
                return (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                    <div style={{ position: 'relative', width: '38px', height: '38px', flexShrink: 0 }}>
                      <svg width="38" height="38" style={{ transform: 'rotate(-90deg)', display: 'block' }}>
                        <circle cx="19" cy="19" r={sr} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3.5" />
                        <circle cx="19" cy="19" r={sr} fill="none" stroke={col} strokeWidth="3.5"
                          strokeDasharray={`${sd} ${sc}`} strokeLinecap="round"
                          style={{ transition: 'stroke-dasharray 0.04s linear' }}
                        />
                      </svg>
                      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', fontWeight: 800, color: col }}>{s}</span>
                      </div>
                    </div>
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', fontWeight: 500, lineHeight: 1.2 }}>{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Gradient divider */}
        <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.07) 30%, rgba(255,255,255,0.07) 70%, transparent)', margin: '0 16px' }} />

        {/* Core Web Vitals — 2×2 grid */}
        <div style={{ padding: '12px 14px 10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
            <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.05)' }} />
            <span style={{ fontSize: '8px', fontWeight: 700, color: 'rgba(255,255,255,0.22)', letterSpacing: '0.12em', textTransform: 'uppercase' as const }}>{dash.wpComparison}</span>
            <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.05)' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '7px' }}>
            {dash.vitals.map((v, i) => {
              const isHov = hoveredVital === i;
              return (
                <div
                  key={v.name}
                  onMouseEnter={() => setHoveredVital(i)}
                  onMouseLeave={() => setHoveredVital(null)}
                  style={{
                    padding: '10px 11px',
                    borderRadius: '11px',
                    background: isHov
                      ? 'rgba(34,197,94,0.1)'
                      : vitalsVisible ? 'rgba(34,197,94,0.05)' : 'rgba(255,255,255,0.02)',
                    border: isHov
                      ? '1px solid rgba(34,197,94,0.4)'
                      : vitalsVisible ? '1px solid rgba(34,197,94,0.18)' : '1px solid rgba(255,255,255,0.04)',
                    opacity: vitalsVisible ? 1 : 0,
                    transform: vitalsVisible
                      ? isHov ? 'scale(1.03) translateY(-1px)' : 'scale(1) translateY(0)'
                      : 'scale(0.95) translateY(4px)',
                    boxShadow: isHov ? '0 6px 20px rgba(34,197,94,0.15)' : 'none',
                    cursor: 'default',
                    transition: `opacity 0.3s ease ${i * 0.06}s, transform 0.25s ease, background 0.2s, border-color 0.2s, box-shadow 0.2s`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '9px', fontWeight: 700,
                      color: isHov ? '#4ADE80' : 'rgba(255,255,255,0.55)',
                      transition: 'color 0.2s',
                      lineHeight: 1.2,
                    }}>{v.name}</span>
                    <div style={{
                      width: '13px', height: '13px', borderRadius: '50%', flexShrink: 0,
                      background: isHov ? 'rgba(34,197,94,0.25)' : 'rgba(34,197,94,0.15)',
                      border: `1px solid ${isHov ? 'rgba(34,197,94,0.7)' : 'rgba(34,197,94,0.4)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'background 0.2s, border-color 0.2s',
                    }}>
                      <svg width="6" height="6" viewBox="0 0 9 9" fill="none"><path d="M1.5 4.5l2.3 2.3L7.5 2" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '15px', fontWeight: 700, color: '#fff', lineHeight: 1 }}>{VITAL_VALS[i]}</div>
                  <div style={{ fontSize: '8px', color: 'rgba(255,255,255,0.22)', marginTop: '4px', lineHeight: 1.3 }}>{v.desc}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* WP bar chart comparison */}
        <div style={{ margin: '0 12px 14px', padding: '11px 13px', borderRadius: '13px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ fontSize: '9px', fontWeight: 700, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em', textTransform: 'uppercase' as const, marginBottom: '12px' }}>
            {dash.wpComparison}
          </div>
          {[
            { label: dash.ourWeb, val: '1.1 s', pct: 23, color: '#22C55E', glow: true },
            { label: 'WordPress', val: '4.8 s', pct: 96, color: '#EF4444', glow: false },
          ].map((row, ri) => {
            const isBarHov = hoveredBar === ri;
            return (
              <div
                key={row.label}
                style={{ marginBottom: ri === 0 ? '10px' : 0 }}
                onMouseEnter={() => setHoveredBar(ri)}
                onMouseLeave={() => setHoveredBar(null)}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span style={{
                    fontSize: '9px', fontWeight: 600,
                    color: isBarHov ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.4)',
                    transition: 'color 0.2s',
                  }}>{row.label}</span>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', fontWeight: 800,
                    color: isBarHov ? row.color : `${row.color}BB`,
                    transition: 'color 0.2s',
                  }}>{row.val}</span>
                </div>
                <div style={{ height: isBarHov ? '9px' : '7px', borderRadius: '4px', background: 'rgba(255,255,255,0.05)', overflow: 'hidden', position: 'relative', transition: 'height 0.2s ease' }}>
                  <div style={{
                    position: 'absolute', left: 0, top: 0, bottom: 0,
                    width: vitalsVisible ? `${row.pct}%` : '0%',
                    background: row.glow
                      ? 'linear-gradient(90deg, #15803D, #4ADE80)'
                      : 'linear-gradient(90deg, #991B1B, #EF4444)',
                    borderRadius: '4px',
                    transition: `width 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${ri * 0.15}s`,
                    boxShadow: row.glow
                      ? `0 0 ${isBarHov ? '16px' : '8px'} rgba(74,222,128,${isBarHov ? 0.7 : 0.4})`
                      : `0 0 ${isBarHov ? '12px' : '0px'} rgba(239,68,68,0.4)`,
                  }} />
                </div>
              </div>
            );
          })}
          <div style={{ fontSize: '8px', color: 'rgba(255,255,255,0.18)', marginTop: '8px', textAlign: 'center' }}>{dash.barHint}</div>
        </div>

      </div>
    </div>
  );
}

/* ─── Stat strip numeric meta (non-translated) ───────────────── */
const STAT_META = [
  { from: 60, to: 90, suffix: '+', value: '90+' },
  { from: 24, to: 0, suffix: '', value: '0' },
  { from: 0, to: 100, suffix: '%', value: '100%' },
];

/* ─── Main export ────────────────────────────────────────────── */
export default function WDCleanCode() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const card0WrapRef = useRef<HTMLDivElement>(null);
  const card1WrapRef = useRef<HTMLDivElement>(null);
  const statStripRef = useRef<HTMLDivElement>(null);

  const inView = useInView(sectionRef, { once: true, amount: 0.1 });
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });
  const mockupInView = useInView(mockupRef, { once: true, amount: 0.2 });
  const statStripInView = useInView(statStripRef, { once: true, amount: 0.5 });

  // Scroll-spy: track which card is centred in viewport (once: false)
  const card0Focused = useInView(card0WrapRef, { once: false, amount: 0.55 });
  const card1Focused = useInView(card1WrapRef, { once: false, amount: 0.55 });

  const [openCard, setOpenCard] = useState<number>(0);

  return (
    <section
      id="cistykod"
      style={{
        backgroundColor: '#FFFFFF',
        padding: '80px 24px',
        position: 'relative',
      }}
    >
      <div style={{
        position: 'absolute', top: '15%', left: '-10%',
        width: '400px', height: '400px',
        background: 'radial-gradient(ellipse, rgba(245,158,11,0.05) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', right: '-8%',
        width: '350px', height: '350px',
        background: 'radial-gradient(ellipse, rgba(255,107,0,0.05) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative' }}>

        {/* ── Heading ── */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{ textAlign: 'center', marginBottom: '56px' }}
        >
          <h2 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(20px, 2.8vw, 32px)',
            fontWeight: 800,
            color: '#111827',
            lineHeight: 1.15,
            letterSpacing: '-0.5px',
            marginBottom: '14px',
          }}>
            {t.cleanCode.heading}
            <br />
            <span style={{ color: '#FF6B00', fontSize: 'clamp(28px, 4.2vw, 48px)', letterSpacing: '-1px' }}>{t.cleanCode.headingAccent}</span>
          </h2>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(13px, 1.6vw, 16px)',
            color: '#9CA3AF',
            maxWidth: '480px', margin: '0 auto', lineHeight: 1.7,
          }}>
            {t.cleanCode.subheading}
          </p>
        </motion.div>

        {/* ── 2-col layout ── */}
        <div
          ref={sectionRef}
          className="wdcc-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '48px',
            alignItems: 'stretch',
          }}
        >
          {/* LEFT: dashboard */}
          <motion.div
            ref={mockupRef}
            initial={{ opacity: 0, x: -24 }}
            animate={mockupInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', flexDirection: 'column' }}
          >
            <div style={{ flex: 1 }}>
              <PageSpeedDashboard inView={mockupInView} />
            </div>
          </motion.div>

          {/* RIGHT: accordion cards + stat strip */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

            {/* Card 0 — scroll-spy wrapper */}
            <div ref={card0WrapRef}>
              <Card
                {...CARD_STYLE[0]}
                badge={t.cleanCode.cards[0].badge}
                title={t.cleanCode.cards[0].title}
                bullets={[...t.cleanCode.cards[0].bullets]}
                footerText={t.cleanCode.cards[0].footer}
                inView={inView}
                isOpen={openCard === 0}
                isDimmed={card1Focused && !card0Focused}
                onToggle={() => setOpenCard(openCard === 0 ? -1 : 0)}
              />
            </div>

            {/* Card 1 — scroll-spy wrapper */}
            <div ref={card1WrapRef}>
              <Card
                {...CARD_STYLE[1]}
                badge={t.cleanCode.cards[1].badge}
                title={t.cleanCode.cards[1].title}
                bullets={[...t.cleanCode.cards[1].bullets]}
                footerText={t.cleanCode.cards[1].footer}
                inView={inView}
                isOpen={openCard === 1}
                isDimmed={card0Focused && !card1Focused}
                onToggle={() => setOpenCard(openCard === 1 ? -1 : 1)}
              />
            </div>

            {/* CTA — no card, open layout */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.45, ease: 'easeOut' }}
              style={{ paddingTop: '8px' }}
            >
              {/* Separator */}
              <div style={{
                height: '1px',
                background: 'linear-gradient(90deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.10) 40%, rgba(0,0,0,0.03) 100%)',
                marginBottom: '22px',
              }} />

              {/* Content: text left, button right */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '20px',
                flexWrap: 'wrap' as const,
              }}>
                {/* Left: text */}
                <div style={{ flex: 1, minWidth: '180px' }}>
                  <p style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 'clamp(16px, 1.8vw, 19px)',
                    fontWeight: 700,
                    color: '#111827',
                    lineHeight: 1.3,
                    letterSpacing: '-0.4px',
                    marginBottom: '5px',
                  }}>
                    Zní to jako web, který váš byznys potřebuje?
                  </p>
                  <p style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '12px',
                    color: '#9CA3AF',
                    fontWeight: 500,
                  }}>
                    Transparentní ceny, žádné skryté poplatky.
                  </p>
                </div>

                {/* Right: button with pulsing glow */}
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <motion.div
                    animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.15, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                      position: 'absolute', inset: '-8px',
                      borderRadius: '100px',
                      background: 'radial-gradient(ellipse, rgba(255,107,0,0.38) 0%, transparent 70%)',
                      filter: 'blur(7px)',
                      pointerEvents: 'none',
                    }}
                  />
                  <motion.a
                    href="#cenik"
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      position: 'relative',
                      display: 'inline-block',
                      padding: '13px 26px',
                      borderRadius: '100px',
                      background: 'linear-gradient(135deg, #FF6B00, #FF8C00)',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '14px',
                      fontWeight: 700,
                      color: '#FFFFFF',
                      letterSpacing: '0.01em',
                      textDecoration: 'none',
                      boxShadow: '0 4px 16px rgba(255,107,0,0.4)',
                      whiteSpace: 'nowrap' as const,
                    }}
                  >
                    Prohlédnout ceník →
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes wdCursor {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes wdPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.75); }
        }
        @media (max-width: 768px) {
          .wdcc-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .wdcc-grid > div:first-child {
            position: static !important;
          }
        }
      `}</style>
    </section>
  );
}
