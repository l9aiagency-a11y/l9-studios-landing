'use client';

import { motion, AnimatePresence } from 'framer-motion';
import type { AuditCategoryData } from './demoData';

const ease = [0.22, 1, 0.36, 1] as const;
const font = "'Inter', sans-serif";
const mono = "'JetBrains Mono', monospace";

function scoreColor(score: number): {
  color: string; tint: string;
  hoverBg: string; hoverBorder: string; glow: string;
} {
  if (score <= 3) return {
    color: '#EF4444', tint: 'rgba(239,68,68,0.04)',
    hoverBg: 'rgba(239,68,68,0.04)', hoverBorder: '1px solid rgba(239,68,68,0.2)',
    glow: '0 0 20px rgba(239,68,68,0.08)',
  };
  if (score <= 6) return {
    color: '#F59E0B', tint: 'rgba(245,158,11,0.04)',
    hoverBg: 'rgba(245,158,11,0.04)', hoverBorder: '1px solid rgba(245,158,11,0.15)',
    glow: 'none',
  };
  return {
    color: '#22C55E', tint: 'rgba(34,197,94,0.04)',
    hoverBg: 'rgba(34,197,94,0.04)', hoverBorder: '1px solid rgba(34,197,94,0.2)',
    glow: 'none',
  };
}

/* SVG chevron — cleaner than text ▼ */
function Chevron({ open, color: chevronColor }: { open: boolean; color: string }) {
  return (
    <motion.svg
      width="14" height="14" viewBox="0 0 14 14" fill="none"
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.3, ease }}
      style={{ display: 'block', flexShrink: 0 }}
    >
      <path
        d="M3.5 5.25L7 8.75L10.5 5.25"
        stroke={open ? '#FF6B00' : '#999'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transition: 'stroke 0.25s ease' }}
      />
    </motion.svg>
  );
}

interface Props {
  category: AuditCategoryData;
  index: number;
  animate: boolean;
  isOpen: boolean;
  onToggle: () => void;
}

export default function AuditCategory({ category, index, animate, isOpen, onToggle }: Props) {
  const delay = index * 0.08;
  const { color, tint, hoverBg, hoverBorder, glow } = scoreColor(category.score);
  const barPercent = (category.score / 10) * 100;
  const isCritical = category.score <= 3;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={animate ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease }}
    >
      <motion.div
        onClick={onToggle}
        whileHover={!isOpen ? { y: -2 } : undefined}
        style={{
          background: isOpen ? tint : isCritical ? 'rgba(239,68,68,0.02)' : '#fff',
          border: isOpen ? `1px solid ${color}` : isCritical ? '1px solid rgba(239,68,68,0.15)' : '1px solid #eaeaea',
          borderLeft: isOpen ? `4px solid ${color}` : isCritical ? `4px solid rgba(239,68,68,0.4)` : '1px solid #eaeaea',
          borderRadius: '14px',
          padding: '20px 24px',
          cursor: 'pointer',
          boxShadow: isCritical ? glow : '0 1px 3px rgba(0,0,0,0.04)',
          transition: 'border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease',
          willChange: 'transform',
        }}
        onMouseEnter={(e) => {
          if (!isOpen) {
            e.currentTarget.style.background = hoverBg;
            e.currentTarget.style.borderColor = color;
            e.currentTarget.style.boxShadow = isCritical
              ? '0 0 24px rgba(239,68,68,0.12)'
              : `0 4px 16px ${color}20`;
          }
        }}
        onMouseLeave={(e) => {
          if (!isOpen) {
            e.currentTarget.style.background = isCritical ? 'rgba(239,68,68,0.02)' : '#fff';
            e.currentTarget.style.borderColor = isCritical ? 'rgba(239,68,68,0.15)' : '#eaeaea';
            e.currentTarget.style.boxShadow = isCritical ? glow : '0 1px 3px rgba(0,0,0,0.04)';
          }
        }}
      >
        {/* Header row */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          {/* Left: icon + label */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
            <span style={{ fontSize: '18px', flexShrink: 0 }}>{category.icon}</span>
            <span style={{
              fontFamily: font, fontSize: '15px', fontWeight: 600,
              color: '#1a1a2e', whiteSpace: 'nowrap',
            }}>
              {category.label}
            </span>
          </div>

          {/* Right: mini bar + score + chevron */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
            {/* Mini progress bar */}
            <div style={{
              width: '80px', height: '4px', borderRadius: '2px',
              background: '#f0f0f0', overflow: 'hidden',
            }}>
              <motion.div
                initial={{ width: '0%' }}
                animate={animate ? { width: `${barPercent}%` } : { width: '0%' }}
                transition={{ duration: 0.8, delay: delay + 0.2, ease }}
                style={{ height: '100%', borderRadius: '2px', background: color, minHeight: '4px' }}
              />
            </div>

            {/* Score */}
            <span style={{
              fontFamily: mono, fontSize: '18px', fontWeight: 800,
              color, minWidth: '40px', textAlign: 'right',
            }}>
              {category.score}/10
            </span>

            {/* SVG Chevron */}
            <Chevron open={isOpen} color={color} />
          </div>
        </div>

        {/* Expanded content */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease }}
              style={{ overflow: 'hidden' }}
            >
              {/* Full-width progress bar — redraws on each open */}
              <div style={{
                width: '100%', height: '8px', borderRadius: '4px',
                background: '#f0f0f0', margin: '14px 0', overflow: 'hidden',
              }}>
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: `${barPercent}%` }}
                  transition={{ duration: 0.8, ease }}
                  style={{ height: '100%', borderRadius: '4px', background: color, minHeight: '8px' }}
                />
              </div>

              {/* Recommendation */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.15 }}
                style={{
                  fontFamily: font, fontSize: '14px', lineHeight: 1.6,
                  color: '#555', margin: 0,
                  wordWrap: 'break-word', overflowWrap: 'break-word',
                }}
              >
                {category.recommendation}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
