'use client';

import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import FadeUp from '@/components/ui/FadeUp';
import { useLanguage } from '@/lib/i18n';

export default function HowItWorks() {
  const { t, lang } = useLanguage();
  const cs = lang === 'cs';
  const de = lang === 'de';
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [litNodes, setLitNodes] = useState([false, false, false, false]);

  useEffect(() => {
    if (!inView) return;
    const delays = [0, 400, 800, 1200];
    const timers = delays.map((delay, i) =>
      setTimeout(() => {
        setLitNodes(prev => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      }, delay)
    );
    return () => timers.forEach(clearTimeout);
  }, [inView]);

  const steps = [
    { title: t('howItWorks.s1_title'), description: t('howItWorks.s1_desc') },
    { title: t('howItWorks.s2_title'), description: t('howItWorks.s2_desc') },
    { title: t('howItWorks.s3_title'), description: t('howItWorks.s3_desc') },
    { title: t('howItWorks.s4_title'), description: t('howItWorks.s4_desc') },
  ];

  const gradientPart = cs ? '24 hodin' : de ? '24 Stunden' : '24 hours';
  const heading = t('howItWorks.heading');
  const parts = heading.split(gradientPart);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="hiw-section"
      style={{ padding: '96px 24px', backgroundColor: '#050505', position: 'relative', overflow: 'hidden' }}
    >
      {/* Mobile responsive styles */}
      <style>{`
        @media (max-width: 767px) {
          /* Timeline nodes area */
          .hiw-timeline-wrap {
            margin-bottom: 24px !important;
          }
          /* Hide horizontal lines */
          .hiw-timeline-line,
          .hiw-timeline-fill {
            display: none !important;
          }
          /* Switch node grid to vertical */
          .hiw-nodes-grid {
            grid-template-columns: 1fr !important;
            gap: 0 !important;
          }
          /* Each node becomes a horizontal row with circle left, text right */
          .hiw-node-cell {
            justify-content: flex-start !important;
            padding-left: 0 !important;
            position: relative;
          }
          /* Vertical connecting line between nodes */
          .hiw-nodes-grid::before {
            content: '';
            position: absolute;
            left: 15px;
            top: 16px;
            bottom: 16px;
            width: 2px;
            background: rgba(0,119,255,0.18);
            border-radius: 1px;
            z-index: 0;
          }
          .hiw-node-cell {
            display: flex !important;
            align-items: center !important;
            gap: 14px;
            padding: 10px 0 10px 0 !important;
          }
          /* Show mobile labels next to circles */
          .hiw-node-mobile-label {
            display: flex !important;
            flex-direction: column;
            gap: 2px;
          }
          .hiw-node-mobile-title {
            font-family: 'Inter', sans-serif;
            font-size: 15px;
            font-weight: 600;
            letter-spacing: -0.3px;
            color: #FFFFFF;
          }
          .hiw-node-mobile-title--last {
            color: #2ed573;
          }
          .hiw-node-mobile-desc {
            font-family: 'Inter', sans-serif;
            font-size: 13px;
            color: #6a6a7a;
            line-height: 1.6;
          }
          /* Hide cards row on mobile — content is shown inline with timeline nodes */
          .hiw-cards-row {
            display: none !important;
          }
        }
        /* Desktop: hide mobile-only labels */
        @media (min-width: 768px) {
          .hiw-node-mobile-label {
            display: none !important;
          }
        }
      `}</style>
      {/* Glow */}
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '800px', height: '500px', background: 'radial-gradient(ellipse, rgba(0,119,255,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <FadeUp>
            <p className="section-label" style={{ justifyContent: 'center' }}>{t('howItWorks.label')}</p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 'clamp(30px, 4vw, 52px)', lineHeight: 1.15, letterSpacing: '-1.5px', color: '#FFFFFF' }}>
              {parts[0]}
              <span style={{ background: 'linear-gradient(135deg, #0077FF, #4DA6FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'inline-block' }}>
                {gradientPart}
              </span>
              {parts[1]}
            </h2>
          </FadeUp>
        </div>

        {/* Timeline nodes row */}
        <div className="hiw-timeline-wrap" style={{ position: 'relative', marginBottom: '20px' }}>
          {/* Base line */}
          <div className="hiw-timeline-line" style={{ position: 'absolute', left: '12.5%', right: '12.5%', top: '50%', marginTop: '-1px', height: '2px', backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: '1px', zIndex: 0 }} />
          {/* Animated fill */}
          <motion.div
            className="hiw-timeline-fill"
            initial={{ width: '0%' }}
            animate={inView ? { width: '100%' } : {}}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            style={{ position: 'absolute', left: '12.5%', top: '50%', marginTop: '-1px', height: '2px', backgroundColor: 'rgba(0,119,255,0.18)', borderRadius: '1px', zIndex: 0 }}
          />
          {/* Nodes */}
          <div className="hiw-nodes-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', position: 'relative', zIndex: 1 }}>
            {[1, 2, 3, 4].map((n, i) => {
              const isLit = litNodes[i];
              const isLast = i === 3;
              const borderColor = isLit ? (isLast ? '#2ed573' : '#0077FF') : 'rgba(255,255,255,0.1)';
              const numColor = isLit ? (isLast ? '#2ed573' : '#0077FF') : 'rgba(255,255,255,0.25)';
              const shadow = isLit
                ? `0 0 12px ${isLast ? 'rgba(46,213,115,0.4)' : 'rgba(0,119,255,0.35)'}, 0 0 0 4px ${isLast ? 'rgba(46,213,115,0.06)' : 'rgba(0,119,255,0.06)'}`
                : 'none';
              return (
                <div key={n} className="hiw-node-cell" style={{ display: 'flex', justifyContent: 'center' }}>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '50%',
                    border: `2px solid ${borderColor}`,
                    backgroundColor: '#0a0a0f',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: shadow,
                    transition: 'border-color 0.5s ease, box-shadow 0.5s ease',
                    flexShrink: 0,
                    position: 'relative',
                    zIndex: 1,
                  }}>
                    <span style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '13px', fontWeight: 500,
                      color: numColor,
                      transition: 'color 0.5s ease',
                      lineHeight: 1,
                    }}>
                      {n}
                    </span>
                  </div>
                  {/* Mobile-only: inline step label */}
                  <div className="hiw-node-mobile-label">
                    <span className={`hiw-node-mobile-title${isLast ? ' hiw-node-mobile-title--last' : ''}`}>{steps[i].title}</span>
                    <span className="hiw-node-mobile-desc">{steps[i].description}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cards row */}
        <div className="hiw-cards-row" style={{ display: 'flex', alignItems: 'stretch', gap: '0' }}>
          {steps.map((step, i) => (
            <React.Fragment key={i}>
              <motion.div
                className="hiw-card"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.15, ease: 'easeOut' }}
                style={{
                  flex: 1,
                  padding: '28px 24px',
                  backgroundColor: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '16px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Top accent line */}
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
                  background: i === 3
                    ? 'linear-gradient(90deg, transparent, rgba(46,213,115,0.25), transparent)'
                    : 'linear-gradient(90deg, transparent, rgba(0,119,255,0.2), transparent)',
                }} />
                <h3 style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '15px', fontWeight: 600, letterSpacing: '-0.3px',
                  color: i === 3 ? '#2ed573' : '#FFFFFF',
                  marginBottom: '10px',
                }}>
                  {step.title}
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#6a6a7a', lineHeight: 1.65 }}>
                  {step.description}
                </p>
              </motion.div>

              {i < 3 && (
                <div className="hiw-arrow" style={{ display: 'flex', alignItems: 'center', padding: '0 10px', flexShrink: 0 }}>
                  <span style={{ color: 'rgba(255,255,255,0.15)', fontSize: '16px', fontWeight: 300, lineHeight: 1 }}>→</span>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

      </div>
    </section>
  );
}
