'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

/* ── Count-up ── */
function useCountUp(target: number, active: boolean, duration = 2000) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(ease * target));
      if (p < 1) requestAnimationFrame(step);
      else setValue(target);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);
  return value;
}

/* ── Card A: PageSpeed gauge ── */
function CardPageSpeed({ inView }: { inView: boolean }) {
  const score = useCountUp(98, inView, 2000);
  const [barsVisible, setBarsVisible] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setBarsVisible(true), 900);
    return () => clearTimeout(t);
  }, [inView]);

  const r = 44;
  const circ = 2 * Math.PI * r;
  const dashFill = (score / 100) * circ;
  const bars = [
    { label: 'SEO', val: 100 },
    { label: 'Perf', val: 98 },
    { label: 'Best', val: 95 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.01, boxShadow: '0 24px 64px rgba(0,0,0,0.28)' }}
      style={{
        gridColumn: '1 / 4',
        backgroundColor: '#1A1A1A',
        borderRadius: '20px',
        overflow: 'hidden',
        padding: '36px',
        display: 'flex',
        gap: '40px',
        alignItems: 'center',
        position: 'relative',
        minHeight: '230px',
        cursor: 'default',
        boxShadow: '0 4px 24px rgba(0,0,0,0.18)',
        transition: 'box-shadow 0.3s ease, transform 0.3s ease',
      }}
    >
      {/* Dot grid overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        pointerEvents: 'none',
      }} />

      {/* Left text */}
      <div style={{ flex: 1, position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '5px',
          padding: '3px 10px', borderRadius: '100px', marginBottom: '14px',
          backgroundColor: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.22)',
          fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 700, color: '#22C55E',
        }}>
          PageSpeed Insights
        </div>
        <h3 style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 'clamp(20px, 2.2vw, 26px)', fontWeight: 800, color: '#FFFFFF',
          letterSpacing: '-0.6px', lineHeight: 1.2, margin: '0 0 12px',
        }}>
          Načte se dřív,<br />než stačíte mrknout.
        </h3>
        <p style={{
          fontFamily: "'Inter', sans-serif", fontSize: '14px',
          color: 'rgba(255,255,255,0.4)', lineHeight: 1.65, margin: 0,
        }}>
          Čistý kód bez zbytečného balastu. Google vás odmění vyšší pozicí, zákazníci ocení plynulost.
        </p>
      </div>

      {/* Right: gauge + bars */}
      <div style={{
        flexShrink: 0, display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '18px', position: 'relative', zIndex: 1,
      }}>
        {/* Ring */}
        <div style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute', inset: '-18px',
            background: `radial-gradient(circle, rgba(34,197,94,${score > 0 ? 0.18 : 0}) 0%, transparent 65%)`,
            filter: 'blur(12px)', pointerEvents: 'none',
          }} />
          <svg width="112" height="112" style={{ display: 'block' }}>
            <circle cx="56" cy="56" r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="9" />
            <circle
              cx="56" cy="56" r={r}
              fill="none"
              stroke="#22C55E"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={`${dashFill} ${circ}`}
              transform="rotate(-90 56 56)"
              style={{ filter: 'drop-shadow(0 0 7px rgba(34,197,94,0.65))' }}
            />
          </svg>
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '30px', fontWeight: 900, lineHeight: 1, letterSpacing: '-2px', color: '#22C55E',
            }}>{score}</span>
            <span style={{
              fontFamily: "'Inter', sans-serif", fontSize: '9px',
              color: 'rgba(255,255,255,0.28)', fontWeight: 600, letterSpacing: '1px',
            }}>SKÓRE</span>
          </div>
        </div>

        {/* Mini bars */}
        <div style={{ display: 'flex', gap: '12px' }}>
          {bars.map((b, i) => (
            <div key={b.label} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px',
              opacity: barsVisible ? 1 : 0,
              transform: barsVisible ? 'translateY(0)' : 'translateY(8px)',
              transition: `opacity 0.4s ease ${i * 0.12}s, transform 0.4s ease ${i * 0.12}s`,
            }}>
              <div style={{
                width: '38px', height: '4px', borderRadius: '4px',
                backgroundColor: 'rgba(255,255,255,0.08)', overflow: 'hidden',
              }}>
                <div style={{
                  height: '100%',
                  width: barsVisible ? `${b.val}%` : '0%',
                  backgroundColor: '#22C55E',
                  borderRadius: '4px',
                  transition: `width 0.9s ease ${0.4 + i * 0.14}s`,
                  boxShadow: '0 0 6px rgba(34,197,94,0.7)',
                }} />
              </div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: 700, color: '#22C55E' }}>{b.val}</span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '9px', color: 'rgba(255,255,255,0.28)', fontWeight: 600 }}>{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ── Card B: Mobilní dokonalost ── */
function CardMobile({ inView }: { inView: boolean }) {
  const devices = [
    { label: 'Mobil', w: 40, h: 68, active: true },
    { label: 'Tablet', w: 60, h: 52, active: false },
    { label: 'Desktop', w: 80, h: 50, active: false },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.01, boxShadow: '0 16px 48px rgba(0,0,0,0.1)' }}
      style={{
        gridColumn: '4 / 6',
        backgroundColor: '#FFFFFF',
        borderRadius: '20px',
        overflow: 'hidden',
        padding: '32px 28px',
        borderLeft: '1px solid rgba(0,0,0,0.07)',
        borderRight: '1px solid rgba(0,0,0,0.07)',
        borderBottom: '1px solid rgba(0,0,0,0.07)',
        borderTop: '4px solid #FF6B00',
        boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
        display: 'flex', flexDirection: 'column', gap: '20px',
        cursor: 'default',
        transition: 'box-shadow 0.3s ease, transform 0.3s ease',
      }}
    >
      <div>
        <h3 style={{
          fontFamily: "'Inter', sans-serif", fontSize: '20px', fontWeight: 800,
          color: '#09090B', letterSpacing: '-0.4px', margin: '0 0 8px', lineHeight: 1.2,
        }}>
          Mobilní dokonalost
        </h3>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#6B7280', lineHeight: 1.65, margin: 0 }}>
          60 % vašich zákazníků přichází z mobilu. Pixel perfect na každém zařízení.
        </p>
      </div>

      {/* Devices */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '16px' }}>
        {devices.map((d, i) => (
          <motion.div
            key={d.label}
            initial={{ opacity: 0.2 }}
            animate={inView ? { opacity: 1 } : { opacity: 0.2 }}
            transition={{ duration: 0.5, delay: 0.5 + i * 0.3 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}
          >
            <div style={{
              width: d.w, height: d.h,
              borderRadius: d.w === 40 ? '10px' : d.w === 60 ? '8px' : '6px',
              border: `2px solid ${d.active ? '#FF6B00' : '#D1D5DB'}`,
              backgroundColor: '#F9FAFB',
              boxShadow: d.active ? '0 0 18px rgba(255,107,0,0.28)' : 'none',
              display: 'flex', flexDirection: 'column', overflow: 'hidden',
              flexShrink: 0,
            }}>
              <div style={{
                height: d.w === 40 ? 6 : 5,
                backgroundColor: d.active ? 'rgba(255,107,0,0.15)' : '#F3F4F6',
                flexShrink: 0,
              }} />
              <div style={{ flex: 1, padding: '4px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                <div style={{ height: 3, borderRadius: 2, backgroundColor: d.active ? 'rgba(255,107,0,0.2)' : '#E5E7EB' }} />
                <div style={{ height: 3, borderRadius: 2, backgroundColor: d.active ? 'rgba(255,107,0,0.1)' : '#F3F4F6', width: '70%' }} />
              </div>
            </div>
            <span style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '10px', fontWeight: 700,
              color: d.active ? '#FF6B00' : '#9CA3AF',
              textTransform: 'uppercase', letterSpacing: '0.6px',
            }}>
              {d.label}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

/* ── Card C: SEO / Line chart ── */
function CardSEO({ inView }: { inView: boolean }) {
  const growth = useCountUp(180, inView, 2200);
  const chartW = 200;
  const chartH = 64;

  // Points going from bottom-left upward to top-right
  const rawPoints: [number, number][] = [
    [0, 58], [40, 48], [80, 36], [120, 22], [160, 10], [200, 3],
  ];
  const pathD = rawPoints.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
  const fillD = `${pathD} L${chartW},${chartH} L0,${chartH} Z`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.01, boxShadow: '0 16px 48px rgba(0,0,0,0.1)' }}
      style={{
        gridColumn: '1 / 3',
        backgroundColor: '#FFFFFF',
        borderRadius: '20px',
        overflow: 'hidden',
        padding: '32px 28px',
        border: '1px solid rgba(0,0,0,0.07)',
        boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
        display: 'flex', flexDirection: 'column', gap: '16px',
        cursor: 'default',
        transition: 'box-shadow 0.3s ease, transform 0.3s ease',
      }}
    >
      <div>
        <h3 style={{
          fontFamily: "'Inter', sans-serif", fontSize: '20px', fontWeight: 800,
          color: '#09090B', letterSpacing: '-0.4px', margin: '0 0 6px', lineHeight: 1.2,
        }}>
          Google vás najde
        </h3>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#6B7280', lineHeight: 1.6, margin: 0 }}>
          SEO od prvního dne — strukturovaně, bez příplatků.
        </p>
      </div>

      {/* Chart */}
      <div style={{ position: 'relative' }}>
        <svg
          width="100%"
          viewBox={`0 0 ${chartW} ${chartH + 18}`}
          preserveAspectRatio="none"
          style={{ display: 'block', overflow: 'visible' }}
        >
          {/* Horizontal grid lines */}
          {[10, 30, 55].map(y => (
            <line key={y} x1="0" y1={y} x2={chartW} y2={y}
              stroke="rgba(0,0,0,0.05)" strokeWidth="1" />
          ))}
          {/* Fill */}
          <path d={fillD} fill="rgba(255,107,0,0.07)" />
          {/* Animated line */}
          <motion.path
            d={pathD}
            fill="none"
            stroke="#FF6B00"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 1.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* End dot */}
          <motion.circle
            cx={rawPoints[rawPoints.length - 1][0]}
            cy={rawPoints[rawPoints.length - 1][1]}
            r="4.5"
            fill="#FF6B00"
            initial={{ opacity: 0, scale: 0 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.3, delay: 2.1 }}
          />
          {/* X labels */}
          {['M1', 'M2', 'M3', 'M4', 'M5', 'M6'].map((label, i) => (
            <text
              key={label}
              x={i * 40}
              y={chartH + 16}
              textAnchor="middle"
              fontSize="8"
              fill="rgba(0,0,0,0.28)"
              fontFamily="Inter, sans-serif"
              fontWeight="600"
            >
              {label}
            </text>
          ))}
        </svg>
      </div>

      {/* Big metric */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '4px' }}>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '36px', fontWeight: 900, color: '#FF6B00',
          lineHeight: 1, letterSpacing: '-1.5px',
        }}>+{growth}%</span>
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#9CA3AF', fontWeight: 500 }}>
          průměrný nárůst návštěvnosti
        </span>
      </div>
    </motion.div>
  );
}

/* ── Card D: WordPress vs Čistý kód ── */
function CardMaintenance({ inView }: { inView: boolean }) {
  const wpItems = ['24 aktualizací/rok', 'Bezpečnostní rizika', 'Pomalé načítání'];
  const cleanItems = ['0 aktualizací', 'Maximální bezpečnost', 'Bleskové načítání'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.01, boxShadow: '0 20px 60px rgba(255,107,0,0.12)' }}
      style={{
        gridColumn: '3 / 6',
        backgroundImage: 'linear-gradient(135deg, #FFF8F0 0%, #FFFFFF 60%)',
        borderRadius: '20px',
        overflow: 'hidden',
        padding: '36px 32px',
        border: '1px solid rgba(255,107,0,0.12)',
        boxShadow: '0 2px 12px rgba(255,107,0,0.06)',
        display: 'flex', flexDirection: 'column', gap: '24px',
        cursor: 'default',
        transition: 'box-shadow 0.3s ease, transform 0.3s ease',
      }}
    >
      <h3 style={{
        fontFamily: "'Inter', sans-serif", fontSize: '20px', fontWeight: 800,
        color: '#09090B', letterSpacing: '-0.4px', margin: 0, lineHeight: 1.2,
      }}>
        Plné vlastnictví. Nulová závislost.
      </h3>

      {/* Comparison */}
      <div style={{ display: 'flex', flex: 1, position: 'relative' }}>
        {/* WordPress column */}
        <div style={{ flex: 1, paddingRight: '20px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center',
            padding: '3px 10px', borderRadius: '100px', marginBottom: '14px',
            backgroundColor: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.18)',
            fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 700, color: '#EF4444',
          }}>
            WordPress
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {wpItems.map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <span style={{
                  width: '16px', height: '16px', borderRadius: '50%', flexShrink: 0,
                  backgroundColor: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="7" height="7" viewBox="0 0 8 8" fill="none">
                    <path d="M1.5 1.5l5 5M6.5 1.5l-5 5" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </span>
                <span style={{
                  fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 500,
                  color: '#9CA3AF', textDecoration: 'line-through', lineHeight: 1.4,
                }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dashed vertical divider */}
        <div style={{
          width: '1px', alignSelf: 'stretch', flexShrink: 0,
          backgroundImage: 'repeating-linear-gradient(to bottom, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 6px, transparent 6px, transparent 14px)',
        }} />

        {/* Clean code column */}
        <div style={{ flex: 1, paddingLeft: '20px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center',
            padding: '3px 10px', borderRadius: '100px', marginBottom: '14px',
            backgroundColor: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)',
            fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 700, color: '#16A34A',
          }}>
            Čistý kód
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {cleanItems.map((item) => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <span style={{
                  width: '16px', height: '16px', borderRadius: '50%', flexShrink: 0,
                  backgroundColor: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="8" height="8" viewBox="0 0 9 9" fill="none">
                    <path d="M1.5 4.5l2.3 2.3L7.5 2" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <span style={{
                  fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 600,
                  color: '#15803D', lineHeight: 1.4,
                }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Big metric */}
      <div style={{ paddingTop: '20px', borderTop: '1px solid rgba(0,0,0,0.07)' }}>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 'clamp(22px, 2.8vw, 30px)', fontWeight: 900,
          color: '#FF6B00', letterSpacing: '-1.5px', lineHeight: 1,
        }}>0 Kč / měsíc za údržbu</span>
        <p style={{
          fontFamily: "'Inter', sans-serif", fontSize: '13px',
          color: '#9CA3AF', margin: '6px 0 0', fontWeight: 500,
        }}>
          Web je po zaplacení 100 % váš — navždy.
        </p>
      </div>
    </motion.div>
  );
}

/* ── Main ── */
export default function WDDeliverables() {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });
  const gridInView = useInView(gridRef, { once: true, amount: 0.08 });

  return (
    <section style={{ backgroundColor: '#FFFFFF', padding: 'clamp(72px, 10vw, 128px) clamp(20px, 5vw, 56px)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{ textAlign: 'center', marginBottom: 'clamp(40px, 6vw, 64px)', fontFamily: "'Inter', sans-serif" }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#FF6B00', flexShrink: 0, display: 'inline-block' }} />
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#FF6B00' }}>
              Co dostanete
            </span>
          </div>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, color: '#09090B',
            lineHeight: 1.1, letterSpacing: '-1.2px', marginBottom: 16,
          }}>
            Žádné kompromisy.{' '}
            <span style={{
              backgroundImage: 'linear-gradient(90deg, #FF6B00, #FFAA00)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Žádné skryté poplatky.
            </span>
          </h2>
          <p style={{ fontSize: 'clamp(14px, 1.4vw, 17px)', color: '#6B7280', lineHeight: 1.7, maxWidth: 520, margin: '0 auto' }}>
            Každý web stavíme na čistém kódu. Žádný WordPress, žádné šablony, žádná závislost.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div
          ref={gridRef}
          className="wd-bento-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '20px',
          }}
        >
          <CardPageSpeed inView={gridInView} />
          <CardMobile inView={gridInView} />
          <CardSEO inView={gridInView} />
          <CardMaintenance inView={gridInView} />
        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .wd-bento-grid {
            grid-template-columns: 1fr !important;
          }
          .wd-bento-grid > * {
            grid-column: 1 / 2 !important;
          }
        }
      `}</style>
    </section>
  );
}
