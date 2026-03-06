'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useSpring, useTransform } from 'motion/react';
import { useLanguage } from '@/lib/i18n';

/* ─── data ─────────────────────────────────────────────────────────────── */

const CONVS_BASE = [
  { handle: 'daniel_masek',  initial: 'D', color: '#6366f1', isActive: true,  preview: 'Super, kdy mám přijít na Skin Fade?', typing: true },
  { handle: 'michal_zeman',  initial: 'M', color: '#ec4899', isActive: true,  preview: 'Combo Fade + Beard Trim — mám zájem!', typing: false },
  { handle: 'ondra_kopecky', initial: 'O', color: '#f97316', isActive: false, preview: 'Středa 14:30 potvrzena ✅', typing: false },
  { handle: 'jan_simanek',   initial: 'J', color: '#22c55e', isActive: false, preview: 'Zamluveno na čtvrtek 13:30 🙌', typing: false },
];

const BARS_PCTS = [40, 65, 55, 80, 90, 45, 30];

const SPARKLINE_46 = [20, 35, 28, 45, 38, 52, 46];
const SPARKLINE_9A = [3, 5, 4, 7, 6, 8, 9];
const SPARKLINE_9B = [2, 4, 3, 5, 6, 7, 9];
const SPARKLINE_88 = [72, 78, 75, 80, 82, 85, 88];

/* ─── animated count ─────────────────────────────────────────────────────── */

function AnimatedNumber({
  target,
  suffix = '',
  color = '#fff',
  duration = 1.5,
  fontSize = 28,
}: {
  target: number;
  suffix?: string;
  color?: string;
  duration?: number;
  fontSize?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const spring = useSpring(0, { duration: duration * 1000, bounce: 0 });
  const display = useTransform(spring, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (inView) spring.set(target);
  }, [inView, target, spring]);

  return (
    <motion.span
      ref={ref}
      style={{
        fontFamily: "'JetBrains Mono',monospace",
        fontSize,
        fontWeight: 800,
        color,
        lineHeight: 1,
        display: 'block',
        textShadow: '0 0 20px rgba(255,255,255,0.1)',
      }}
    >
      {display}
    </motion.span>
  );
}

/* ─── sparkline svg ─────────────────────────────────────────────────────── */

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const w = 80, h = 24;
  const min = Math.min(...data), max = Math.max(...data);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / (max - min || 1)) * (h - 4) - 2;
    return `${x},${y}`;
  });
  return (
    <svg width={w} height={h} style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id={`sg-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        points={pts.join(' ')}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* last dot */}
      <circle
        cx={w}
        cy={parseFloat(pts[pts.length - 1].split(',')[1])}
        r="2.5"
        fill={color}
        opacity="0.9"
      />
    </svg>
  );
}

/* ─── typing indicator ─────────────────────────────────────────────────── */

function TypingDots() {
  return (
    <div style={{ display: 'flex', gap: 3, alignItems: 'center', height: 16 }}>
      {[0, 1, 2].map(i => (
        <motion.div
          key={i}
          style={{ width: 5, height: 5, borderRadius: '50%', background: '#4DA6FF' }}
          animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.18, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

/* ─── pulsing dot ──────────────────────────────────────────────────────── */

function PulseDot({ color }: { color: string }) {
  return (
    <div style={{ position: 'relative', width: 8, height: 8, flexShrink: 0 }}>
      <motion.div
        style={{
          position: 'absolute', inset: -3, borderRadius: '50%',
          background: color, opacity: 0.3,
        }}
        animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
      />
      <div style={{
        width: 8, height: 8, borderRadius: '50%',
        background: color, position: 'relative',
        boxShadow: `0 0 6px ${color}`,
      }} />
    </div>
  );
}

/* ─── card ──────────────────────────────────────────────────────────────── */

function Card({
  children,
  style,
  glowColor = 'rgba(0,119,255,0.08)',
  borderColor = 'rgba(255,255,255,0.06)',
  hoverGlow = 'rgba(0,119,255,0.12)',
  delay = 0,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
  glowColor?: string;
  borderColor?: string;
  hoverGlow?: string;
  delay?: number;
}) {
  const [hov, setHov] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.65, delay, ease: [0.23, 1, 0.32, 1] }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: `rgba(255,255,255,0.06)`,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: `1px solid ${hov ? 'rgba(0,119,255,0.14)' : borderColor}`,
        borderRadius: 20,
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 0.3s, box-shadow 0.3s, transform 0.3s',
        transform: hov ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: hov
          ? `0 24px 60px rgba(0,0,0,0.45), 0 0 0 1px rgba(0,119,255,0.08), inset 0 1px 0 rgba(255,255,255,0.06)`
          : `0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)`,
        ...style,
      }}
    >
      {/* inner glow */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 20,
        background: hov ? hoverGlow : glowColor,
        transition: 'background 0.4s',
        pointerEvents: 'none',
      }} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </motion.div>
  );
}

/* ─── component ─────────────────────────────────────────────────────────── */

export default function DashboardShowcase() {
  const { t, lang } = useLanguage();

  const dayAbbrs = lang === 'cs'
    ? ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne']
    : lang === 'de'
    ? ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']
    : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const BARS = BARS_PCTS.map((pct, i) => ({ day: dayAbbrs[i], pct }));

  const statusActive = t('dashboard.status_active');
  const statusResolved = t('dashboard.status_resolved');

  const agoLabels = lang === 'cs'
    ? ['před 2 min', 'před 3 hod', 'včera', 'včera']
    : lang === 'de'
    ? ['vor 2 Min', 'vor 3 Std', 'gestern', 'gestern']
    : ['2 min ago', '3h ago', 'yesterday', 'yesterday'];

  const CONVS = CONVS_BASE.map((c, i) => ({
    ...c,
    status: c.isActive ? statusActive : statusResolved,
    ago: agoLabels[i],
  }));

  const miniStats = lang === 'cs'
    ? [
        { dot: '#0077FF', text: 'Odezva 1.8s' },
        { dot: '#2ed573', text: 'AI řeší 94%' },
        { dot: '#ffa502', text: 'Leady 9' },
      ]
    : lang === 'de'
    ? [
        { dot: '#0077FF', text: 'Reaktion 1.8s' },
        { dot: '#2ed573', text: 'KI löst 94%' },
        { dot: '#ffa502', text: 'Leads 9' },
      ]
    : [
        { dot: '#0077FF', text: 'Response 1.8s' },
        { dot: '#2ed573', text: 'AI solves 94%' },
        { dot: '#ffa502', text: 'Leads 9' },
      ];

  return (
    <section
      id="dashboard"
      style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.06), transparent 60%), #050505', padding: '80px 24px', position: 'relative', overflow: 'hidden' }}
    >
      {/* ── background orbs ── */}
      <motion.div
        style={{
          position: 'absolute', width: 700, height: 700, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,119,255,0.07) 0%, transparent 70%)',
          top: '10%', left: '20%', filter: 'blur(60px)', pointerEvents: 'none',
        }}
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        style={{
          position: 'absolute', width: 500, height: 500, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(46,213,115,0.05) 0%, transparent 70%)',
          bottom: '15%', right: '15%', filter: 'blur(80px)', pointerEvents: 'none',
        }}
        animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* subtle dot grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.3,
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)',
      }} />

      {/* ── heading ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        style={{ maxWidth: 680, margin: '0 auto 80px', textAlign: 'center', position: 'relative' }}
      >
        <p className="section-label" style={{ justifyContent: 'center', marginBottom: 20 }}>{t('dashboard.sectionLabel')}</p>
        <h2 style={{
          fontFamily: "'Inter',sans-serif", fontWeight: 700,
          fontSize: 'clamp(36px,5vw,60px)', letterSpacing: '-2px',
          color: '#fff', lineHeight: 1.1, marginBottom: 20,
        }}>
          {lang === 'cs' ? <>Vše na{' '}</> : lang === 'de' ? <>Alles an{' '}</> : <>Everything in{' '}</>}
          <span style={{
            background: 'linear-gradient(135deg,#0077FF 30%,#4DA6FF 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>{t('dashboard.headingGradient')}</span>
        </h2>
        <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 17, color: '#A0A0A0', lineHeight: 1.7, margin: 0 }}>
          {t('dashboard.desc')}
        </p>
      </motion.div>

      {/* ── bento grid — 5 columns ── */}
      <div className="dashboard-bento-grid" style={{
        maxWidth: 1100, margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gridTemplateRows: 'auto auto',
        gap: 16,
        position: 'relative',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 24,
        padding: 16,
        boxShadow: '0 25px 50px rgba(59,130,246,0.05)',
      }}>

        {/* ── CARD 1 — Konverzace (span 3) ── */}
        <Card
          style={{ gridColumn: 'span 3' }}
          hoverGlow="rgba(0,119,255,0.1)"
          delay={0.1}
        >
          {/* animated gradient border accent */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 1,
            background: 'linear-gradient(90deg, transparent, rgba(0,119,255,0.6), rgba(77,166,255,0.4), transparent)',
          }} />

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, fontWeight: 600, color: '#fff' }}>
              {t('dashboard.conversations_card')}
            </span>
            <motion.span
              animate={{ boxShadow: ['0 0 0px rgba(0,119,255,0)', '0 0 8px rgba(0,119,255,0.4)', '0 0 0px rgba(0,119,255,0)'] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              style={{
                fontFamily: "'JetBrains Mono',monospace", fontSize: 11,
                background: 'rgba(0,119,255,0.12)', color: '#4DA6FF',
                borderRadius: 100, padding: '3px 10px',
                border: '1px solid rgba(0,119,255,0.2)',
              }}
            >
              {t('dashboard.total')}
            </motion.span>
          </div>

          <div>
            {CONVS.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.25 + i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.025)' }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '12px 8px', borderRadius: 10,
                  borderBottom: i < CONVS.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                  cursor: 'default',
                }}
              >
                {/* avatar */}
                <div style={{
                  width: 38, height: 38, borderRadius: '50%',
                  background: `linear-gradient(135deg, ${c.color}, ${c.color}aa)`,
                  flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'Inter',sans-serif", fontSize: 14, fontWeight: 700, color: '#fff',
                  boxShadow: `0 4px 12px ${c.color}44`,
                }}>
                  {c.initial}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, fontWeight: 600, color: '#fff' }}>
                      {c.handle}
                    </span>
                    <span style={{
                      fontFamily: "'Inter',sans-serif", fontSize: 10, padding: '2px 7px', borderRadius: 100,
                      background: c.isActive ? 'rgba(46,213,115,0.1)' : 'rgba(150,150,150,0.09)',
                      color: c.isActive ? '#2ed573' : 'rgba(255,255,255,0.35)',
                      border: `1px solid ${c.isActive ? 'rgba(46,213,115,0.2)' : 'rgba(255,255,255,0.08)'}`,
                      display: 'flex', alignItems: 'center', gap: 5,
                    }}>
                      {c.isActive && <PulseDot color="#2ed573" />}
                      {c.status}
                    </span>
                  </div>
                  {c.typing
                    ? <TypingDots />
                    : <p style={{
                        fontFamily: "'Inter',sans-serif", fontSize: 12, color: 'rgba(255,255,255,0.35)',
                        margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                      }}>{c.preview}</p>
                  }
                </div>

                <span style={{
                  fontFamily: "'Inter',sans-serif", fontSize: 11,
                  color: 'rgba(255,255,255,0.22)', flexShrink: 0, whiteSpace: 'nowrap',
                }}>
                  {c.ago}
                </span>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* ── CARD 2 — Statistiky (span 2) ── */}
        <Card style={{ gridColumn: 'span 2' }} delay={0.2}>
          <div style={{
            position: 'absolute', top: 0, right: 0, left: 0, height: 1,
            background: 'linear-gradient(90deg, transparent, rgba(77,166,255,0.4), transparent)',
          }} />

          <div style={{ marginBottom: 18 }}>
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, fontWeight: 600, color: '#fff' }}>
              {t('dashboard.statistics')}
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[
              { label: t('dashboard.messages'),   target: 46,  suffix: '',  color: '#fff',    spark: SPARKLINE_46 },
              { label: t('dashboard.ai_handled'), target: 9,   suffix: '',  color: '#2ed573', spark: SPARKLINE_9A, sub: '+20%' },
              { label: t('dashboard.new_leads'),  target: 9,   suffix: '',  color: '#ffa502', spark: SPARKLINE_9B },
              { label: t('dashboard.satisfaction'), target: 88, suffix: '%', color: '#0077FF', spark: SPARKLINE_88 },
            ].map(({ label, target, suffix, color, spark, sub }) => (
              <div
                key={label}
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: `1px solid rgba(255,255,255,0.08)`,
                  borderBottom: `2px solid ${color}44`,
                  borderRadius: 12, padding: '14px 14px 10px',
                  position: 'relative', overflow: 'hidden',
                }}
              >
                <p style={{
                  fontFamily: "'Inter',sans-serif", fontSize: 10, color: 'rgba(255,255,255,0.4)',
                  margin: '0 0 6px', textTransform: 'uppercase', letterSpacing: '0.06em',
                }}>{label}</p>
                <AnimatedNumber target={target} suffix={suffix} color={color} fontSize={26} />
                {sub && (
                  <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 10, color: '#2ed573', margin: '4px 0 4px' }}>{sub}</p>
                )}
                <div style={{ marginTop: 6, opacity: 0.7 }}>
                  <Sparkline data={spark} color={color} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* ── CARD 3 — AI návratnost (span 2) ── */}
        <Card
          style={{
            gridColumn: 'span 2',
            background: 'rgba(46,213,115,0.035)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            textAlign: 'center', position: 'relative',
            minHeight: 220,
          }}
          borderColor="rgba(46,213,115,0.1)"
          hoverGlow="rgba(46,213,115,0.08)"
          delay={0.3}
        >
          {/* animated ring */}
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
            {[1, 1.5, 2].map((scale, i) => (
              <motion.div
                key={i}
                style={{
                  position: 'absolute',
                  width: 120, height: 120, borderRadius: '50%',
                  border: '1px solid rgba(46,213,115,0.12)',
                }}
                animate={{ scale: [scale, scale + 0.3, scale], opacity: [0.6, 0.2, 0.6] }}
                transition={{ duration: 3 + i * 0.8, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
              />
            ))}
          </div>

          <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
            <span style={{ fontSize: 24, lineHeight: 1, marginBottom: 10 }}>💰</span>
            <AnimatedNumber
              target={5100}
              suffix=" Kč"
              color="#2ed573"
              duration={2}
              fontSize={34}
            />
            <p style={{
              fontFamily: "'Inter',sans-serif", fontSize: 13,
              color: 'rgba(255,255,255,0.5)', margin: '10px 0 6px',
            }}>
              {t('dashboard.returned_month')}
            </p>
            <p style={{
              fontFamily: "'Inter',sans-serif", fontSize: 11,
              color: 'rgba(255,255,255,0.3)', margin: 0,
            }}>
              {t('dashboard.clients_returned')}
            </p>
            <div style={{ marginTop: 20, opacity: 0.45 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/bile logo bez pozadi.png" alt="L9 AI Studios" style={{ height: 28, width: 'auto' }} />
            </div>
          </div>
        </Card>

        {/* ── CARD 4 — Aktivita (span 3) ── */}
        <Card style={{ gridColumn: 'span 3' }} delay={0.35}>
          <div style={{
            position: 'absolute', top: 0, right: 0, left: 0, height: 1,
            background: 'linear-gradient(90deg, transparent, rgba(0,119,255,0.4), transparent)',
          }} />

          <div style={{ marginBottom: 20 }}>
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, fontWeight: 600, color: '#fff' }}>
              {t('dashboard.weekly_activity')}
            </span>
          </div>

          {/* grid lines behind bars */}
          <div style={{ position: 'relative', height: 120, marginBottom: 6 }}>
            {[25, 50, 75, 100].map(pct => (
              <div key={pct} style={{
                position: 'absolute', bottom: `${pct}%`, left: 0, right: 0, height: 1,
                background: 'rgba(255,255,255,0.04)',
              }} />
            ))}

            {/* bars */}
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'flex-end', gap: 8,
            }}>
              {BARS.map((b, i) => (
                <div key={b.day} style={{
                  flex: 1, display: 'flex', flexDirection: 'column',
                  alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end',
                }}>
                  <div style={{ width: '100%', position: 'relative' }}>
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${b.pct * 1.1}px` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.23, 1, 0.32, 1] }}
                      style={{
                        width: '100%',
                        background: `linear-gradient(180deg, #4DA6FF 0%, #0055cc 100%)`,
                        opacity: 0.8,
                        borderRadius: '4px 4px 0 0',
                        position: 'relative', overflow: 'hidden',
                      }}
                    >
                      {/* shimmer */}
                      <motion.div
                        style={{
                          position: 'absolute', inset: 0,
                          background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)',
                          backgroundSize: '200% 100%',
                        }}
                        animate={{ backgroundPosition: ['-200% 0', '200% 0'] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.1, ease: 'linear' }}
                      />
                    </motion.div>
                    {/* dot on top */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.7 + i * 0.08, type: 'spring', stiffness: 300 }}
                      style={{
                        position: 'absolute', top: -4, left: '50%', transform: 'translateX(-50%)',
                        width: 6, height: 6, borderRadius: '50%',
                        background: '#4DA6FF', boxShadow: '0 0 6px #4DA6FF',
                      }}
                    />
                  </div>
                  <span style={{
                    fontFamily: "'JetBrains Mono',monospace", fontSize: 9,
                    color: 'rgba(255,255,255,0.35)', marginTop: 8,
                  }}>
                    {b.day}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* mini stats */}
          <div style={{
            display: 'flex', gap: 24, marginTop: 18,
            paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.05)',
          }}>
            {miniStats.map(({ dot, text }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <motion.div
                  style={{
                    width: 7, height: 7, borderRadius: '50%',
                    background: dot, flexShrink: 0,
                  }}
                  animate={{ boxShadow: [`0 0 0px ${dot}`, `0 0 8px ${dot}`, `0 0 0px ${dot}`] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: Math.random() * 1.5 }}
                />
                <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 12, color: dot }}>
                  {text}
                </span>
              </div>
            ))}
          </div>
        </Card>

      </div>


      {/* ── responsive ── */}
      <style>{`
        @media (max-width: 768px) {
          .dashboard-bento-grid {
            grid-template-columns: 1fr !important;
          }
          .dashboard-bento-grid > div {
            grid-column: 1 !important;
          }
        }
      `}</style>
    </section>
  );
}
