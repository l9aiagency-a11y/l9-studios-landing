'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { useLanguage } from '@/lib/i18n';

interface StatItem {
  value: string;
  numericValue: number;
  prefix: string;
  suffix: string;
  label: string;
}

function AnimatedNumber({ numericValue, prefix, suffix, start }: { numericValue: number; prefix: string; suffix: string; start: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    const duration = 1500;
    const steps = 60;
    const increment = numericValue / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= numericValue) {
        setCount(numericValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [start, numericValue]);

  return (
    <span>
      {prefix}{count}{suffix}
    </span>
  );
}

export default function Stats() {
  const { t } = useLanguage();

  const stats: StatItem[] = [
    { value: '< 2 min', numericValue: 2, prefix: '< ', suffix: ' min', label: t('stats.s1_label') },
    { value: '3x', numericValue: 3, prefix: '', suffix: 'x', label: t('stats.s2_label') },
    { value: '24/7', numericValue: 24, prefix: '', suffix: '/7', label: t('stats.s3_label') },
    { value: '5 days', numericValue: 5, prefix: '', suffix: ' days', label: t('stats.s4_label') },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      style={{
        backgroundColor: '#0E0E0E',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '64px 24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Accent line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '200px',
          height: '2px',
          background: 'linear-gradient(90deg, transparent, #0077FF, transparent)',
        }}
      />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '40px',
            textAlign: 'center',
          }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i, ease: 'easeOut' }}
              style={{ position: 'relative' }}
            >
              {/* Separator */}
              {i > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '1px',
                    height: '60px',
                    backgroundColor: 'rgba(255,255,255,0.06)',
                    display: 'none',
                  }}
                  className="md:block"
                />
              )}

              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: 'clamp(36px, 5vw, 56px)',
                  letterSpacing: '-2px',
                  lineHeight: 1,
                  marginBottom: '8px',
                  background: 'linear-gradient(135deg, #0077FF 0%, #4DA6FF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                <AnimatedNumber
                  numericValue={stat.numericValue}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  start={isInView}
                />
              </div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '13px',
                  color: '#6B6B6B',
                  lineHeight: 1.5,
                  maxWidth: '160px',
                  margin: '0 auto',
                }}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
