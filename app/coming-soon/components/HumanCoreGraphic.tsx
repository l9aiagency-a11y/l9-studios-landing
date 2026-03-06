'use client';

import React, { useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { User, Code2, Zap, Sparkles, BarChart2 } from 'lucide-react';

/* ─────────────────────────────── config ──────────────────────────────── */
const SIZE      = 400;        // px — container is always 400×400, scaled via CSS
const CENTER    = SIZE / 2;   // 200
const ORBIT_R   = 130;        // orbit radius
const HUB_R     = 46;         // half of central circle (92px diameter)
const SAT_R     = 24;         // half of satellite circle (48px diameter)
const ORBIT_DEG = 24;         // seconds for one full orbit

const SATS = [
  { Icon: Code2,    label: 'Kód',        color: '#6366F1', angleDeg: -90  },
  { Icon: Zap,      label: 'Rychlost',   color: '#F59E0B', angleDeg:   0  },
  { Icon: Sparkles, label: 'Kreativita', color: '#EC4899', angleDeg:  90  },
  { Icon: BarChart2,label: 'Analytika',  color: '#10B981', angleDeg: 180  },
] as const;

/* ─────────────────── Traveling data dot along one arm ────────────────── */
function DataDot({ dx, dy, delay }: { dx: number; dy: number; delay: number }) {
  return (
    <motion.div
      style={{
        position:    'absolute',
        left:        CENTER,
        top:         CENTER,
        width:       6,
        height:      6,
        borderRadius:'50%',
        marginLeft:  -3,
        marginTop:   -3,
        background:  'linear-gradient(135deg, #F97316, #FBBF24)',
        boxShadow:   '0 0 8px rgba(249,115,22,0.7)',
        zIndex:      4,
      }}
      animate={{
        x:       [0, dx * 0.25, dx * 0.6, dx],
        y:       [0, dy * 0.25, dy * 0.6, dy],
        opacity: [0, 0.95, 0.95, 0],
        scale:   [0.4, 1.1, 1, 0.4],
      }}
      transition={{
        duration:   2.6,
        repeat:     Infinity,
        delay,
        ease:       'easeInOut',
      }}
    />
  );
}

/* ──────────────────────────── main component ─────────────────────────── */
export default function HumanCoreGraphic() {
  /* Shared rotation MotionValue for the whole orbit group */
  const orbitAngle  = useMotionValue(0);
  /* Counter-rotation so satellite icons stay upright */
  const counterAngle = useTransform(orbitAngle, (a) => -a);

  useEffect(() => {
    const ctrl = animate(orbitAngle, 360, {
      duration: ORBIT_DEG,
      repeat:   Infinity,
      ease:     'linear',
    });
    return () => ctrl.stop();
  }, [orbitAngle]);

  return (
    /* Outer wrapper: responsive scale */
    <div className="hcg-outer" style={{ width: '100%', maxWidth: `${SIZE}px`, margin: '0 auto' }}>
      {/* Fixed 400×400 inner — scaled via CSS on small screens */}
      <div
        className="hcg-inner"
        style={{ position: 'relative', width: SIZE, height: SIZE }}
      >

        {/* ── dot-grid background ── */}
        <div style={{
          position:            'absolute',
          inset:               0,
          backgroundImage:     'radial-gradient(circle, rgba(249,115,22,0.18) 1px, transparent 1px)',
          backgroundSize:      '22px 22px',
          borderRadius:        '50%',
          pointerEvents:       'none',
        }} />

        {/* ── dashed orbit ring ── */}
        <div style={{
          position:   'absolute',
          top:        CENTER - ORBIT_R - SAT_R - 10,
          left:       CENTER - ORBIT_R - SAT_R - 10,
          width:      (ORBIT_R + SAT_R + 10) * 2,
          height:     (ORBIT_R + SAT_R + 10) * 2,
          borderRadius:'50%',
          border:     '1px dashed rgba(249,115,22,0.18)',
          pointerEvents:'none',
        }} />

        {/* ══════════════ rotating group ══════════════ */}
        <motion.div
          style={{
            position: 'absolute',
            inset:    0,
            rotate:   orbitAngle,   // drives the whole orbit
          }}
        >
          {/* SVG connection lines — live inside the rotating space */}
          <svg
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
          >
            <defs>
              {/* Each line gets a per-direction gradient */}
              {SATS.map((sat, i) => {
                const rad = (sat.angleDeg * Math.PI) / 180;
                const x2 = CENTER + Math.cos(rad) * ORBIT_R;
                const y2 = CENTER + Math.sin(rad) * ORBIT_R;
                return (
                  <linearGradient
                    key={i}
                    id={`lg${i}`}
                    x1={CENTER} y1={CENTER}
                    x2={x2}     y2={y2}
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%"   stopColor="#F97316" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#F97316" stopOpacity="0.12" />
                  </linearGradient>
                );
              })}
            </defs>

            {SATS.map((sat, i) => {
              const rad = (sat.angleDeg * Math.PI) / 180;
              const x2 = CENTER + Math.cos(rad) * ORBIT_R;
              const y2 = CENTER + Math.sin(rad) * ORBIT_R;
              return (
                <line
                  key={i}
                  x1={CENTER} y1={CENTER}
                  x2={x2}     y2={y2}
                  stroke={`url(#lg${i})`}
                  strokeWidth="1.5"
                  strokeDasharray="5 4"
                />
              );
            })}
          </svg>

          {/* Traveling data dots — 2 per arm, staggered */}
          {SATS.map((sat, i) => {
            const rad = (sat.angleDeg * Math.PI) / 180;
            const dx = Math.cos(rad) * ORBIT_R;
            const dy = Math.sin(rad) * ORBIT_R;
            return (
              <React.Fragment key={i}>
                <DataDot dx={dx} dy={dy} delay={i * 0.65} />
                <DataDot dx={dx} dy={dy} delay={i * 0.65 + 1.3} />
              </React.Fragment>
            );
          })}

          {/* Satellite nodes */}
          {SATS.map((sat, i) => {
            const rad = (sat.angleDeg * Math.PI) / 180;
            const cx = CENTER + Math.cos(rad) * ORBIT_R;
            const cy = CENTER + Math.sin(rad) * ORBIT_R;
            const Icon = sat.Icon;
            return (
              <motion.div
                key={i}
                style={{
                  position:  'absolute',
                  left:      cx - SAT_R,
                  top:       cy - SAT_R,
                  width:     SAT_R * 2,
                  height:    SAT_R * 2,
                  rotate:    counterAngle,   // stays upright
                  zIndex:    5,
                }}
              >
                {/* circle */}
                <motion.div
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
                  style={{
                    width:        '100%',
                    height:       '100%',
                    borderRadius: '50%',
                    background:   '#FFFFFF',
                    border:       '1.5px solid #E5E7EB',
                    boxShadow:    `0 4px 16px rgba(0,0,0,0.07), 0 0 0 4px rgba(249,115,22,0.07)`,
                    display:      'flex',
                    alignItems:   'center',
                    justifyContent:'center',
                  }}
                >
                  <Icon size={20} color={sat.color} strokeWidth={1.8} />
                </motion.div>

                {/* label — counter-rotated, so it always sits below the circle */}
                <p style={{
                  position:       'absolute',
                  top:            '100%',
                  left:           '50%',
                  transform:      'translateX(-50%)',
                  marginTop:      '6px',
                  fontFamily:     "'Inter', sans-serif",
                  fontSize:       '10px',
                  fontWeight:     600,
                  color:          '#9CA3AF',
                  whiteSpace:     'nowrap',
                  letterSpacing:  '0.03em',
                }}>
                  {sat.label}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
        {/* ══════════ end rotating group ══════════ */}

        {/* ── Central hub — NOT inside rotating group ── */}
        <div style={{
          position: 'absolute',
          left:     CENTER - HUB_R,
          top:      CENTER - HUB_R,
          width:    HUB_R * 2,
          height:   HUB_R * 2,
          zIndex:   10,
        }}>
          {/* Pulse ring 1 */}
          <motion.div
            animate={{ scale: [1, 1.9], opacity: [0.35, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
            style={{
              position:     'absolute',
              inset:        '-10px',
              borderRadius: '50%',
              background:   'rgba(249,115,22,0.3)',
              pointerEvents:'none',
            }}
          />
          {/* Pulse ring 2 */}
          <motion.div
            animate={{ scale: [1, 1.5], opacity: [0.2, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut', delay: 0.7 }}
            style={{
              position:     'absolute',
              inset:        '-10px',
              borderRadius: '50%',
              background:   'rgba(249,115,22,0.2)',
              pointerEvents:'none',
            }}
          />

          {/* Main circle */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width:         '100%',
              height:        '100%',
              borderRadius:  '50%',
              background:    'linear-gradient(135deg, #F97316, #EA580C)',
              boxShadow:     '0 0 30px rgba(249,115,22,0.5), 0 0 60px rgba(249,115,22,0.2)',
              display:       'flex',
              flexDirection: 'column',
              alignItems:    'center',
              justifyContent:'center',
              gap:           '2px',
            }}
          >
            <User size={32} color="white" strokeWidth={1.5} />
            <span style={{
              fontFamily:  "'JetBrains Mono', monospace",
              fontSize:    '8px',
              fontWeight:  700,
              color:       'rgba(255,255,255,0.8)',
              letterSpacing:'0.08em',
              textTransform:'uppercase' as const,
            }}>
              Vy
            </span>
          </motion.div>
        </div>

      </div>

      {/* Responsive scale */}
      <style>{`
        .hcg-inner {
          transform-origin: top center;
        }
        @media (max-width: 480px) {
          .hcg-outer { overflow: visible; }
          .hcg-inner {
            transform: scale(0.72);
            margin-bottom: -112px;
          }
        }
        @media (min-width: 481px) and (max-width: 680px) {
          .hcg-inner {
            transform: scale(0.85);
            margin-bottom: -60px;
          }
        }
      `}</style>
    </div>
  );
}
