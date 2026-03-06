'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/i18n';

export default function SocialProof() {
  const { t } = useLanguage();

  const stats = [
    { value: '50K+', label: t('socialProof.s1_label') },
    { value: '100%', label: t('socialProof.s2_label') },
    { value: '30sec', label: t('socialProof.s3_label') },
    { value: '10+', label: t('socialProof.s4_label') },
  ];

  return (
    <section
      id="social-proof"
      style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        backgroundColor: '#0A0A0A',
        padding: '32px 24px',
      }}
    >
      <div
        className="social-proof-inner" style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '0',
        }}
      >
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 * i, ease: 'easeOut' }}
            viewport={{ once: true }}
            style={{
              textAlign: 'center',
              padding: '16px 24px',
              borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
            }}
          >
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(22px, 3vw, 32px)',
                fontWeight: 700,
                letterSpacing: '-1px',
                color: '#FFFFFF',
                marginBottom: '4px',
                background: 'linear-gradient(135deg, #60B4FF 0%, #0077FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {stat.value}
            </p>
            <p
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                color: 'rgba(255,255,255,0.3)',
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
              }}
            >
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
