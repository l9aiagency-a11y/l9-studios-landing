'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

/* ─── Animated horizontal bar ──────────────────────────────── */
function Bar({
  label, icon, pct, barColor, labelColor, animate, delay = 0,
  bounce = false, striped = false, shimmer = false, trackColor,
}: {
  label: string; icon: React.ReactNode; pct: number;
  barColor: string; labelColor: string;
  animate: boolean; delay?: number; bounce?: boolean;
  striped?: boolean; shimmer?: boolean; trackColor?: string;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          fontFamily: "'Inter', sans-serif", fontSize: '12px',
          fontWeight: 600, color: labelColor,
        }}>
          {icon}{label}
        </span>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: '13px',
          fontWeight: 800, color: labelColor,
        }}>
          {pct}%
        </span>
      </div>
      {/* Track */}
      <div style={{
        height: '8px', borderRadius: '100px',
        backgroundColor: trackColor || 'rgba(0,0,0,0.08)',
        overflow: 'hidden',
        position: 'relative',
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: animate ? `${pct}%` : 0 }}
          transition={bounce
            ? { duration: 1.5, delay, ease: [0.34, 1.56, 0.64, 1] }
            : { duration: 1.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }
          }
          style={{
            height: '100%',
            background: barColor,
            borderRadius: '100px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Hatched waste pattern */}
          {striped && (
            <div style={{
              position: 'absolute', inset: 0,
              backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.5) 0px, rgba(255,255,255,0.5) 1.5px, transparent 1.5px, transparent 5px)',
              borderRadius: '100px',
            }} />
          )}
          {/* Shimmer sweep */}
          {shimmer && (
            <div className="wd-bar-shimmer" style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.45) 50%, transparent 100%)',
              borderRadius: '100px',
            }} />
          )}
        </motion.div>
      </div>
    </div>
  );
}

/* ─── Bullet items ──────────────────────────────────────────── */
function BulletBad({ text }: { text: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '9px' }}>
      <div style={{
        width: '16px', height: '16px', borderRadius: '50%',
        background: '#FEE2E2', border: '1px solid #FECACA',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0, marginTop: '1px',
      }}>
        <svg width="7" height="7" viewBox="0 0 7 7" fill="none">
          <path d="M1 1l5 5M6 1L1 6" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>
      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#B91C1C', fontWeight: 500, lineHeight: 1.55 }}>{text}</span>
    </div>
  );
}

function BulletGood({ text, white }: { text: string; white?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '9px' }}>
      <div style={{
        width: '16px', height: '16px', borderRadius: '50%',
        background: white ? 'rgba(34,197,94,0.12)' : '#DCFCE7',
        border: white ? '1px solid rgba(34,197,94,0.35)' : '1px solid #86EFAC',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0, marginTop: '1px',
      }}>
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
          <path d="M1.5 4l2 2L6.5 2" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: white ? '#1A1A1A' : '#15803D', fontWeight: 500, lineHeight: 1.55 }}>{text}</span>
    </div>
  );
}

/* ─── Icon components ──────────────────────────────────────── */
const IconCode = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
  </svg>
);
const IconPalette = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/>
    <circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/>
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
  </svg>
);
const IconBrain = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-1.517-2.28A3 3 0 0 1 3 14a3 3 0 0 1 2-2.83V8a2.5 2.5 0 0 1 4.5-1.5Z"/>
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 1.517-2.28A3 3 0 0 0 21 14a3 3 0 0 0-2-2.83V8a2.5 2.5 0 0 0-4.5-1.5Z"/>
  </svg>
);
const IconStar = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

// Delays: card enters at 0s (0.5s dur), bars fill from 0.8s, bullets from ~2.0s
const BULLET_DELAY_START = 2.0;

function ChartCard({
  title, badge, bullets, barLabel1, barLabel2, isOld, inView, enterX,
}: {
  title: string; badge: string; bullets: string[]; barLabel1: string; barLabel2: string; isOld?: boolean;
  inView: boolean; enterX: number;
}) {

  return (
    <motion.div
      initial={{ opacity: 0, x: enterX }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: isOld ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{ flex: 1, minWidth: '280px' }}
    >
      <div style={{
        borderRadius: '20px',
        border: isOld
          ? '1px solid #E5E7EB'
          : '3px solid #FF6B00',
        backgroundColor: isOld ? '#F9FAFB' : '#FFFFFF',
        padding: 0,
        position: 'relative',
        overflow: 'hidden',
        height: '100%',
        boxShadow: isOld
          ? '0 2px 16px rgba(0,0,0,0.05)'
          : '0 0 20px rgba(255,107,0,0.15), 0 25px 50px -12px rgba(0,0,0,0.1)',
      }}>

        {/* Top colour bar */}
        <div style={{
          height: '3px',
          background: isOld
            ? 'linear-gradient(90deg, #EF4444, #F87171, #EF4444)'
            : 'linear-gradient(90deg, #FF6B00, #FFAA00, #FF6B00)',
        }} />

        {/* Diagonal stripes overlay — old card only */}
        {isOld && (
          <div style={{
            position: 'absolute', inset: 0,
            background: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.02) 10px, rgba(0,0,0,0.02) 11px)',
            pointerEvents: 'none',
            zIndex: 0,
          }} />
        )}

        {/* ZASTARALÉ watermark — old card only */}
        {isOld && (
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%) rotate(-15deg)',
            fontFamily: "'Inter', sans-serif",
            fontSize: '48px', fontWeight: 900,
            color: '#000000', opacity: 0.04,
            textTransform: 'uppercase' as const,
            letterSpacing: '4px',
            pointerEvents: 'none',
            zIndex: 1, userSelect: 'none',
            whiteSpace: 'nowrap',
          }}>
            ZASTARALÉ
          </div>
        )}

        {/* L9 watermark — right card only */}
        {!isOld && (
          <img
            src="/bile logo bez pozadi.png"
            alt=""
            style={{
              position: 'absolute', bottom: '16px', right: '16px',
              width: '80px', height: 'auto',
              opacity: 0.06,
              filter: 'brightness(0)',
              pointerEvents: 'none',
              zIndex: 1, userSelect: 'none',
            }}
          />
        )}

        <div style={{ padding: '16px 20px 18px', position: 'relative', zIndex: 2 }}>

          {/* Badge row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '5px',
              padding: '4px 11px 4px 9px',
              borderRadius: '100px',
              backgroundColor: isOld ? '#FEF2F2' : '#22C55E',
              background: isOld ? '#FEF2F2' : '#22C55E',
              border: isOld ? '1px solid #FECACA' : 'none',
              fontFamily: "'Inter', sans-serif",
              fontSize: '10px', fontWeight: 700,
              color: isOld ? '#DC2626' : '#FFFFFF',
              letterSpacing: '0.08em',
              textTransform: 'uppercase' as const,
              boxShadow: isOld ? 'none' : '0 2px 8px rgba(0,0,0,0.1)',
            }}>
              {isOld ? (
                <svg width="7" height="7" viewBox="0 0 7 7" fill="none">
                  <path d="M1 1l5 5M6 1L1 6" stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              ) : (
                <svg width="7" height="7" viewBox="0 0 8 8" fill="none">
                  <path d="M1.5 4l2 2L6.5 2" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
              {badge}
            </span>

            <div style={{
              width: '30px', height: '30px', borderRadius: '8px',
              background: isOld ? '#FEF2F2' : 'rgba(0,0,0,0.05)',
              border: isOld ? '1px solid #FECACA' : '1px solid rgba(0,0,0,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '14px',
            }}>
              {isOld ? '😤' : '🚀'}
            </div>
          </div>

          {/* Title */}
          <h3 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '15px', fontWeight: 800,
            color: '#1A1A1A',
            marginBottom: '14px',
            lineHeight: 1.2, letterSpacing: '-0.3px',
          }}>
            {title}
          </h3>

          {/* Bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '14px' }}>
            {isOld ? (
              <>
                <Bar label={barLabel1} icon={<span style={{ color: '#EF4444' }}><IconCode /></span>}
                  pct={85} barColor="linear-gradient(90deg,#EF4444,#F87171)"
                  labelColor="#EF4444" animate={inView} delay={0.8} striped />
                <Bar label={barLabel2} icon={<span style={{ color: '#F87171' }}><IconPalette /></span>}
                  pct={15} barColor="#FCA5A5"
                  labelColor="#F87171" animate={inView} delay={1.0} />
              </>
            ) : (
              <>
                <Bar label={barLabel1} icon={<span style={{ color: '#6B7280' }}><IconBrain /></span>}
                  pct={10} barColor="#9CA3AF"
                  labelColor="#6B7280" animate={inView} delay={0.8}
                  trackColor="rgba(0,0,0,0.06)" />
                <Bar label={barLabel2} icon={<span style={{ color: '#22C55E' }}><IconStar /></span>}
                  pct={90} barColor="linear-gradient(90deg, #22C55E, #4ADE80)"
                  labelColor="#15803D" animate={inView} delay={1.0} bounce shimmer
                  trackColor="rgba(0,0,0,0.06)" />
              </>
            )}
          </div>

          {/* Divider */}
          <div style={{
            height: '1px',
            background: isOld ? 'rgba(239,68,68,0.12)' : 'rgba(0,0,0,0.08)',
            marginBottom: '10px',
          }} />

          {/* Bullets */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            {bullets.map((text, i) => (
              <motion.div
                key={text}
                initial={{ opacity: 0, y: 6 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.32, delay: BULLET_DELAY_START + i * 0.1, ease: 'easeOut' }}
              >
                {isOld ? (
                  <BulletBad text={text} />
                ) : (
                  <BulletGood text={text} white />
                )}
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </motion.div>
  );
}

const PILLAR_META = [
  { icon: '⚡', color: '#F59E0B', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.25)' },
  { icon: '💰', color: '#10B981', bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.25)' },
  { icon: '🎨', color: '#8B5CF6', bg: 'rgba(139,92,246,0.08)', border: 'rgba(139,92,246,0.25)' },
  { icon: '📈', color: '#FF6B00', bg: 'rgba(255,107,0,0.08)', border: 'rgba(255,107,0,0.25)' },
];

function PillarTicker() {
  const { t } = useLanguage();
  const pillars = t.aiSolution.pillars.map((p, i) => ({ ...p, ...PILLAR_META[i] }));
  const items = [...pillars, ...pillars, ...pillars];

  return (
    <div style={{
      overflow: 'hidden',
      padding: '0 32px',
      maskImage: 'linear-gradient(90deg, transparent 0%, #000 5%, #000 95%, transparent 100%)',
      WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 5%, #000 95%, transparent 100%)',
    }}>
      <div style={{
        display: 'flex',
        gap: '12px',
        width: 'max-content',
        animation: 'wdTickerScroll 28s linear infinite',
      }}>
        {items.map((p, i) => (
          <div
            key={i}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '9px 16px 9px 12px',
              borderRadius: '100px',
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(0,0,0,0.08)',
              boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
              flexShrink: 0,
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{
              width: '28px', height: '28px',
              borderRadius: '8px',
              backgroundColor: p.bg,
              border: `1px solid ${p.border}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '13px',
              flexShrink: 0,
            }}>
              {p.icon}
            </span>
            <span style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '13px',
              fontWeight: 700,
              color: '#09090B',
            }}>
              {p.title}
            </span>
            <span style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              color: '#6B7280',
            }}>
              {p.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Main export ────────────────────────────────────────────── */
export default function WDAISolution() {
  const { t } = useLanguage();
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInView = useInView(chartRef, { once: true, amount: 0.2 });

  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });

  return (
    <section id="reseni" style={{ backgroundColor: '#FAFAFA', padding: '80px 24px', overflow: 'hidden' }}>
      <style>{`
        @keyframes wdGradientCycle {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes wdTickerScroll {
          0%   { transform: translateX(-33.333%); }
          100% { transform: translateX(0); }
        }
        @keyframes wdBarShimmer {
          0%   { transform: translateX(-200%); }
          100% { transform: translateX(200%); }
        }
        .wd-bar-shimmer {
          animation: wdBarShimmer 3s ease-in-out infinite;
        }
      `}</style>

      <div style={{ maxWidth: '1080px', margin: '0 auto' }}>

        {/* ── Heading ── */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          style={{ textAlign: 'center', marginBottom: '72px' }}
        >
          <h2 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(26px, 4vw, 42px)',
            fontWeight: 800,
            color: '#09090B',
            lineHeight: 1.2,
            letterSpacing: '-0.5px',
            marginBottom: '20px',
          }}>
            {t.aiSolution.heading1}<br />
            {t.aiSolution.heading2}
            <span style={{
              fontSize: 'clamp(32px, 5vw, 54px)',
              letterSpacing: '-1.5px',
              background: 'linear-gradient(90deg, #FF6B00, #FF8C00, #FFAA00, #FF6B00)',
              backgroundSize: '300% 300%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'wdGradientCycle 3s ease infinite',
              display: 'inline-block',
            }}>{t.aiSolution.headingWord}</span>
          </h2>

          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(15px, 2vw, 17px)',
            color: '#6B7280',
            maxWidth: '560px',
            margin: '0 auto',
            lineHeight: 1.7,
          }}>
            {t.aiSolution.subheading}
          </p>
        </motion.div>

        {/* ── Bar chart comparison ── */}
        <div
          ref={chartRef}
          style={{
            display: 'flex',
            gap: '0',
            flexWrap: 'wrap',
            marginBottom: '72px',
            alignItems: 'stretch',
            position: 'relative',
          }}
        >
          <ChartCard
            title={t.aiSolution.oldTitle}
            badge={t.aiSolution.oldModel}
            bullets={[...t.aiSolution.oldBullets]}
            barLabel1={t.aiSolution.bars.routineCode}
            barLabel2={t.aiSolution.bars.designBusiness}
            isOld
            inView={chartInView}
            enterX={-40}
          />

          {/* VS divider — people emoji + Vy on left, L9 logo on right */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={chartInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              gap: '24px',
              flexShrink: 0, width: '56px',
              alignSelf: 'center', zIndex: 10,
            }}
          >
            {/* People emoji + Vy */}
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
            }}>
              <span style={{ fontSize: '28px', lineHeight: 1 }}>👥</span>
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '11px', fontWeight: 800,
                color: '#6B7280', letterSpacing: '0.05em',
                textTransform: 'uppercase' as const,
              }}>Vy</span>
            </div>

            {/* VS badge */}
            <div style={{
              width: '48px', height: '48px',
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              border: '2px solid #FF6B00',
              fontFamily: "'Inter', sans-serif",
              fontSize: '15px', fontWeight: 800,
              color: '#FF6B00', letterSpacing: '0.05em',
              boxShadow: '0 4px 16px rgba(255,107,0,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              VS
            </div>

            {/* L9 logo */}
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px',
            }}>
              <img
                src="/bile logo bez pozadi.png"
                alt="L9"
                style={{
                  width: '32px', height: 'auto',
                  filter: 'brightness(0)',
                  pointerEvents: 'none',
                }}
              />
            </div>
          </motion.div>

          <ChartCard
            title={t.aiSolution.newTitle}
            badge={t.aiSolution.newModel}
            bullets={[...t.aiSolution.newBullets]}
            barLabel1={t.aiSolution.bars.aiCode}
            barLabel2={t.aiSolution.bars.designStrategy}
            inView={chartInView}
            enterX={40}
          />
        </div>

      </div>

      {/* ── Pillar ticker ── */}
      <div style={{ marginTop: '48px', marginLeft: '-24px', marginRight: '-24px' }}>
        <PillarTicker />
      </div>
    </section>
  );
}
