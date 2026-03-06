'use client';

import { motion } from 'framer-motion';
import { GlassButton } from '@/components/ui/glass-button';
import { useLanguage } from '@/lib/i18n';

export default function FinalCTA() {
  const { t } = useLanguage();

  return (
    <section
      style={{
        padding: '80px 24px',
        backgroundColor: '#0A0A0A',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
      }}
    >
      {/* Animated bg */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '900px',
            height: '600px',
            background: 'radial-gradient(ellipse, rgba(0,119,255,0.08) 0%, transparent 70%)',
          }}
        />
        {/* Top border glow */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '400px',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(0,119,255,0.5), transparent)',
          }}
        />
      </div>

      <div style={{ maxWidth: '700px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          style={{ marginBottom: '24px' }}
        >
          <p className="section-label" style={{ justifyContent: 'center' }}>{t('finalCta.label')}</p>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          viewport={{ once: true }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 700,
            fontSize: 'clamp(32px, 5vw, 60px)',
            lineHeight: 1.1,
            letterSpacing: '-2px',
            color: '#FFFFFF',
            marginBottom: '20px',
          }}
        >
          {t('finalCta.heading1')}
          <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #0077FF 0%, #4DA6FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {t('finalCta.heading2')}
          </span>
        </motion.h2>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          style={{
            fontSize: '16px',
            color: '#A0A0A0',
            lineHeight: 1.7,
            marginBottom: '48px',
          }}
        >
          {t('finalCta.sub')}
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          style={{ marginBottom: '20px' }}
        >
          <a href="mailto:l9aiagency@gmail.com?subject=Book a Free Demo" style={{ textDecoration: 'none' }}>
            <GlassButton size="lg">{t('finalCta.cta')}</GlassButton>
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '11px',
            color: '#6B6B6B',
            letterSpacing: '1px',
          }}
        >
          {t('finalCta.note')}
        </motion.p>
      </div>
    </section>
  );
}
