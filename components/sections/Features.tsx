'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import FadeUp from '@/components/ui/FadeUp';
import { useLanguage } from '@/lib/i18n';

function useCountUp(target: number, duration = 1200, trigger: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [trigger, target, duration]);
  return value;
}

/* ── Card 1: Chat preview ── */
function ChatPreview({ inView, chatQ, chatA, chatSpeed }: { inView: boolean; chatQ: string; chatA: string; chatSpeed: string }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const t1 = setTimeout(() => setStep(1), 300);
    const t2 = setTimeout(() => setStep(2), 1100);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [inView]);

  return (
    <div style={{ marginTop: '20px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {step >= 1 && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
            style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{
              maxWidth: '80%', padding: '9px 13px', borderRadius: '14px 14px 14px 4px',
              backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)',
              fontSize: '12px', color: '#d0d0d8', lineHeight: 1.5,
              fontFamily: "'Inter', sans-serif",
            }}>
              {chatQ}
            </div>
          </motion.div>
        )}
        {step >= 2 && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
            style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div style={{
              maxWidth: '85%', padding: '9px 13px', borderRadius: '14px 14px 4px 14px',
              backgroundColor: 'rgba(0,119,255,0.15)', border: '1px solid rgba(0,119,255,0.22)',
              fontSize: '12px', color: '#e8e8f0', lineHeight: 1.5,
              fontFamily: "'Inter', sans-serif",
            }}>
              {chatA}
            </div>
          </motion.div>
        )}
      </div>
      {step >= 2 && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.4 }}
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#2ed573', marginTop: '10px' }}>
          {chatSpeed}
        </motion.p>
      )}
    </div>
  );
}

/* ── Card 4: Timeline ── */
function Timeline({ inView, tl1, tl2, tl3 }: { inView: boolean; tl1: string; tl2: string; tl3: string }) {
  const steps = [
    { icon: '📅', text: tl1 },
    { icon: '🔔', text: tl2 },
    { icon: '✂️', text: tl3 },
  ];
  return (
    <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '0' }}>
      {steps.map((s, i) => (
        <motion.div key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.2 + i * 0.3 }}
          style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', position: 'relative' }}
        >
          {/* connecting line */}
          {i < steps.length - 1 && (
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 0.3, delay: 0.4 + i * 0.3 }}
              style={{
                position: 'absolute', left: '11px', top: '22px',
                width: '1px', height: '28px',
                background: 'rgba(0,119,255,0.25)',
                transformOrigin: 'top',
              }}
            />
          )}
          <div style={{
            width: '22px', height: '22px', borderRadius: '50%', flexShrink: 0,
            backgroundColor: 'rgba(0,119,255,0.1)', border: '1px solid rgba(0,119,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '11px', marginTop: '2px',
          }}>
            {s.icon}
          </div>
          <p style={{
            fontFamily: "'Inter', sans-serif", fontSize: '12px',
            color: '#b0b0be', lineHeight: 1.5, paddingBottom: '14px',
          }}>
            {s.text}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

/* ── Card 5: Stars ── */
function Stars({ inView }: { inView: boolean }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '8px', marginTop: '12px' }}>
      <div style={{ display: 'flex', gap: '6px' }}>
        {[0, 1, 2, 3, 4].map(i => (
          <motion.span key={i}
            initial={{ opacity: 0.15, scale: 0.7 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.3, delay: 0.2 + i * 0.12 }}
            style={{ fontSize: '22px', color: '#ffc107', display: 'inline-block' }}
          >
            ★
          </motion.span>
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.9, duration: 0.4 }}
        style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', color: '#e0e0e8', display: 'flex', alignItems: 'center', gap: '6px' }}
      >
        4.8 → 4.9
        <span style={{ color: '#2ed573', fontSize: '12px' }}>↑</span>
      </motion.p>
    </div>
  );
}

/* ── Card styles ── */
const cardBase: React.CSSProperties = {
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.06)',
  borderRadius: '20px',
  padding: '28px',
  position: 'relative',
  overflow: 'hidden',
  transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
};

export default function Features() {
  const { t } = useLanguage();

  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const countVal = useCountUp(100, 1200, inView);

  const heading = t('features.heading');
  const gradientWord = t('features.headingGradient');
  const parts = heading.split(gradientWord);

  const hoverProps = {
    whileHover: { y: -3, borderColor: 'rgba(0,119,255,0.12)', boxShadow: '0 12px 40px rgba(0,0,0,0.4)' },
  };

  return (
    <section
      id="features"
      style={{ padding: '96px 24px', backgroundColor: '#0A0A0A', position: 'relative', overflow: 'hidden' }}
    >
      <style>{`
        @media (max-width: 768px) {
          .bento-grid { grid-template-columns: 1fr !important; }
          .bento-row2 { grid-template-columns: 1fr !important; }
          .bento-row3 { grid-template-columns: 1fr !important; gap: 16px !important; }
        }
        @media (max-width: 640px) {
          .bento-grid { grid-template-columns: 1fr !important; }
          .bento-row2 { grid-template-columns: 1fr !important; }
          .bento-row3 { grid-template-columns: 1fr !important; gap: 12px !important; }
        }
      `}</style>

      {/* Background glow */}
      <div style={{
        position: 'absolute', top: '50%', right: '-200px', transform: 'translateY(-50%)',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(0,119,255,0.1) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto' }} ref={sectionRef}>

        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <FadeUp>
            <p className="section-label" style={{ justifyContent: 'center' }}>{t('features.label')}</p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 style={{
              fontFamily: "'Inter', sans-serif", fontWeight: 700,
              fontSize: 'clamp(28px, 4vw, 48px)', lineHeight: 1.15,
              letterSpacing: '-1.5px', color: '#FFFFFF', marginBottom: '16px',
            }}>
              {parts[0]}
              <span style={{
                background: 'linear-gradient(135deg, #0077FF, #4DA6FF)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundClip: 'text', display: 'inline-block',
              }}>
                {gradientWord}
              </span>
              {parts[1]}
            </h2>
          </FadeUp>
        </div>

        {/* Row 1: 1.5fr | 1fr */}
        <div className="bento-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '16px', marginBottom: '16px' }}>

          {/* Card 1 — Chat preview */}
          <motion.div {...hoverProps} style={cardBase}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,119,255,0.3), transparent)' }} />
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px', marginBottom: '14px',
              backgroundColor: 'rgba(0,119,255,0.1)', border: '1px solid rgba(0,119,255,0.18)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#0077FF">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 600, color: '#fff', marginBottom: '6px', letterSpacing: '-0.3px' }}>
              {t('features.f1_title')}
            </h3>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#8a8a9a', lineHeight: 1.6 }}>
              {t('features.f1_desc')}
            </p>
            <ChatPreview inView={inView} chatQ={t('features.chat_q')} chatA={t('features.chat_a')} chatSpeed={t('features.chat_speed')} />
          </motion.div>

          {/* Card 2 — 100% counter */}
          <motion.div {...hoverProps} style={{ ...cardBase, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,119,255,0.3), transparent)' }} />
            <div>
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px', marginBottom: '14px',
                backgroundColor: 'rgba(0,119,255,0.1)', border: '1px solid rgba(0,119,255,0.18)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#0077FF">
                  <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                </svg>
              </div>
              <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 600, color: '#fff', marginBottom: '6px', letterSpacing: '-0.3px' }}>
                {t('features.f2_title')}
              </h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#8a8a9a', lineHeight: 1.6 }}>
                {t('features.f2_desc')}
              </p>
            </div>
            <div style={{ marginTop: '24px' }}>
              <p style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: '52px', fontWeight: 800,
                background: 'linear-gradient(135deg, #0077FF, #4DA6FF)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundClip: 'text', lineHeight: 1, letterSpacing: '-2px',
                display: 'inline-block',
              }}>
                {countVal}%
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#8a8a9a', marginTop: '4px' }}>
                {t('features.no_msg_lost')}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Row 2: 1fr | 1.5fr */}
        <div className="bento-row2" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '16px', marginBottom: '16px' }}>

          {/* Card 3 — 0 min */}
          <motion.div {...hoverProps} style={{ ...cardBase, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,119,255,0.3), transparent)' }} />
            <div>
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px', marginBottom: '14px',
                backgroundColor: 'rgba(0,119,255,0.1)', border: '1px solid rgba(0,119,255,0.18)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#0077FF">
                  <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/>
                </svg>
              </div>
              <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 600, color: '#fff', marginBottom: '6px', letterSpacing: '-0.3px' }}>
                {t('features.f3_title')}
              </h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#8a8a9a', lineHeight: 1.6 }}>
                {t('features.f3_desc')}
              </p>
            </div>
            <div style={{ marginTop: '24px' }}>
              <p style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: '44px', fontWeight: 800,
                color: '#ffffff', lineHeight: 1, letterSpacing: '-2px',
              }}>
                0 min
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', color: '#8a8a9a', marginTop: '4px' }}>
                {t('features.planning_time')}
              </p>
            </div>
          </motion.div>

          {/* Card 4 — Timeline */}
          <motion.div {...hoverProps} style={cardBase}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,119,255,0.3), transparent)' }} />
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px', marginBottom: '14px',
              backgroundColor: 'rgba(0,119,255,0.1)', border: '1px solid rgba(0,119,255,0.18)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#0077FF">
                <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
              </svg>
            </div>
            <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 600, color: '#fff', marginBottom: '6px', letterSpacing: '-0.3px' }}>
              {t('features.f4_title')}
            </h3>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#8a8a9a', lineHeight: 1.6 }}>
              {t('features.f4_desc')}
            </p>
            <Timeline inView={inView} tl1={t('features.timeline_1')} tl2={t('features.timeline_2')} tl3={t('features.timeline_3')} />
          </motion.div>
        </div>

        {/* Row 3: full width */}
        <motion.div {...hoverProps} className="bento-row3" style={{ ...cardBase, display: 'grid', gridTemplateColumns: '1fr auto', gap: '40px', alignItems: 'center' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,119,255,0.3), transparent)' }} />
          <div>
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px', marginBottom: '14px',
              backgroundColor: 'rgba(0,119,255,0.1)', border: '1px solid rgba(0,119,255,0.18)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#0077FF">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
              </svg>
            </div>
            <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 600, color: '#fff', marginBottom: '6px', letterSpacing: '-0.3px' }}>
              {t('features.f5_title')}
            </h3>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#8a8a9a', lineHeight: 1.6, maxWidth: '480px' }}>
              {t('features.f5_desc')}
            </p>
          </div>
          <div style={{ flexShrink: 0 }}>
            <Stars inView={inView} />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
