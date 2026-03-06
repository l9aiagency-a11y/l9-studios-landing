'use client';

import { useState, useEffect, useId } from 'react';
import { motion } from 'framer-motion';

const mono = "'JetBrains Mono', monospace";
const font = "'Inter', sans-serif";
const ease = [0.22, 1, 0.36, 1] as const;

function scoreColor(score: number): { color: string; light: string; gradient: [string, string] } {
  if (score <= 4) return { color: '#EF4444', light: 'rgba(239,68,68,0.2)', gradient: ['#EF4444', '#F87171'] };
  if (score <= 7) return { color: '#F59E0B', light: 'rgba(245,158,11,0.2)', gradient: ['#F59E0B', '#FBBF24'] };
  return { color: '#22C55E', light: 'rgba(34,197,94,0.2)', gradient: ['#22C55E', '#4ADE80'] };
}

function useCountUp(target: number, duration: number, active: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) { setValue(0); return; }
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - (1 - p) * (1 - p);
      setValue(parseFloat((eased * target).toFixed(1)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, active]);
  return value;
}

interface Props {
  score: number;
  summary?: string;
  animate: boolean;
  size?: number;
  label?: string;
  showSummary?: boolean;
  showParticles?: boolean;
  forceColor?: string;
}

export default function AuditScoreRing({
  score, summary, animate,
  size: sizeProp, label, showSummary = true, showParticles = true, forceColor,
}: Props) {
  const defaults = scoreColor(score);
  const color = forceColor ?? defaults.color;
  const light = forceColor ? `${forceColor}33` : defaults.light;
  const gradient: [string, string] = forceColor ? [forceColor, forceColor] : defaults.gradient;
  const displayValue = useCountUp(score, 1.5, animate);
  const [pulsed, setPulsed] = useState(false);
  const uid = useId();
  const gradientId = `auditScoreGrad-${uid}`;

  useEffect(() => {
    if (!animate) { setPulsed(false); return; }
    const timer = setTimeout(() => setPulsed(true), 1700);
    return () => clearTimeout(timer);
  }, [animate]);

  const size = sizeProp ?? 200;
  const strokeWidth = size >= 180 ? 10 : 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = animate ? (score / 10) : 0;
  const dashOffset = circumference * (1 - progress);
  const orbitRadius = Math.round(size * 0.475);
  const scoreFontSize = size >= 180 ? '48px' : '36px';
  const subFontSize = size >= 180 ? '18px' : '14px';

  const particleClass = `wd-particle-${uid.replace(/:/g, '')}`;

  return (
    <div style={{ textAlign: 'center', marginBottom: showSummary ? '32px' : '0' }}>
      <motion.div
        animate={pulsed ? { scale: [1, 1.03, 1] } : {}}
        transition={{ duration: 0.5, ease, type: 'tween' }}
        style={{
          display: 'inline-block', position: 'relative',
          width: size, height: size,
          filter: animate ? `drop-shadow(0 0 12px ${light})` : 'none',
          transition: 'filter 0.5s ease',
          willChange: 'transform',
        }}
      >
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={gradient[0]} />
              <stop offset="100%" stopColor={gradient[1]} />
            </linearGradient>
          </defs>
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none" stroke="#f0f0f0" strokeWidth={strokeWidth}
          />
          <motion.circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none" stroke={`url(#${gradientId})`} strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={animate ? { strokeDashoffset: dashOffset } : {}}
            transition={{ duration: 1.5, ease }}
          />
        </svg>

        {/* Glow particles */}
        {animate && showParticles && (
          <>
            <div className={`${particleClass} ${particleClass}-1`} style={{ '--particle-color': color } as React.CSSProperties} />
            <div className={`${particleClass} ${particleClass}-2`} style={{ '--particle-color': color } as React.CSSProperties} />
            <div className={`${particleClass} ${particleClass}-3`} style={{ '--particle-color': color } as React.CSSProperties} />
          </>
        )}

        {/* Center text */}
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        }}>
          <motion.span
            animate={animate ? { scale: [1, 1.05, 1] } : {}}
            transition={{ type: 'tween', duration: 0.4, ease: 'easeInOut', delay: 1.2 }}
            style={{
              fontFamily: mono, fontSize: scoreFontSize, fontWeight: 700,
              color: animate ? color : '#e0e0e0',
              lineHeight: 1, transition: 'color 0.5s ease',
            }}
          >
            {animate ? displayValue : '—'}
          </motion.span>
          <span style={{ fontFamily: mono, fontSize: subFontSize, color: '#999' }}>/10</span>
        </div>
      </motion.div>

      {/* Label */}
      {label && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.3, ease }}
          style={{
            fontFamily: font, fontSize: '14px', fontWeight: 600,
            color: '#888', margin: '8px 0 0',
          }}
        >
          {label}
        </motion.p>
      )}

      {/* Summary */}
      {showSummary && summary && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={animate ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5, ease }}
          style={{
            fontFamily: font, fontSize: '15px', color: '#555',
            lineHeight: 1.6, maxWidth: '480px', margin: '16px auto 0',
          }}
        >
          {summary}
        </motion.p>
      )}

      {/* Animated gradient line */}
      {showSummary && (
        <motion.div
          initial={{ width: 0 }}
          animate={animate ? { width: '100px' } : {}}
          transition={{ duration: 0.6, delay: 0.8, ease }}
          style={{
            height: '1px', margin: '12px auto 0',
            background: 'linear-gradient(90deg, transparent, rgba(255,107,0,0.3), transparent)',
          }}
        />
      )}

      {showParticles && (
        <style>{`
          .${particleClass} {
            position: absolute;
            width: 4px; height: 4px;
            border-radius: 50%;
            background: var(--particle-color);
            box-shadow: 0 0 6px var(--particle-color);
            opacity: 0;
            pointer-events: none;
            top: 50%; left: 50%;
          }
          .${particleClass}-1 { animation: ${particleClass}-orbit 1.5s ease-out forwards 0s; }
          .${particleClass}-2 { animation: ${particleClass}-orbit 1.5s ease-out forwards 0.3s; }
          .${particleClass}-3 { animation: ${particleClass}-orbit 1.5s ease-out forwards 0.6s; }
          @keyframes ${particleClass}-orbit {
            0% { opacity: 0.8; transform: translate(-50%, -50%) rotate(-90deg) translateX(${orbitRadius}px); }
            80% { opacity: 0.6; }
            100% { opacity: 0; transform: translate(-50%, -50%) rotate(270deg) translateX(${orbitRadius}px); }
          }
        `}</style>
      )}
    </div>
  );
}
