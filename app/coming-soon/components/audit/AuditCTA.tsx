'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../i18n/LanguageContext';

const font = "'Inter', sans-serif";
const mono = "'JetBrains Mono', monospace";
const ORANGE = '#FF6B00';
const ease = [0.22, 1, 0.36, 1] as const;

interface Props {
  visible: boolean;
  auditId?: string;
}

export default function AuditCTA({ visible, auditId }: Props) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);

  if (!visible) return null;

  const handleCopyLink = async () => {
    if (!auditId) return;
    const url = `${window.location.origin}/audit/${auditId}`;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3, ease }}
    >
      {/* Share button — ghost style */}
      {auditId && (
        <div style={{ textAlign: 'center', marginTop: '32px', marginBottom: '16px' }}>
          <motion.button
            onClick={handleCopyLink}
            whileTap={{ scale: 1.05 }}
            style={{
              fontFamily: font, fontSize: '14px', fontWeight: 600,
              color: copied ? '#22C55E' : '#888',
              background: 'transparent',
              border: `1px solid ${copied ? '#22C55E' : '#ddd'}`,
              borderRadius: '8px', padding: '8px 20px',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={(e) => {
              if (!copied) {
                e.currentTarget.style.borderColor = ORANGE;
                e.currentTarget.style.color = ORANGE;
              }
            }}
            onMouseLeave={(e) => {
              if (!copied) {
                e.currentTarget.style.borderColor = '#ddd';
                e.currentTarget.style.color = '#888';
              }
            }}
          >
            {copied ? `✓ ${t.audit.cta.copied}` : `🔗 ${t.audit.cta.copyLink}`}
          </motion.button>
        </div>
      )}

      {/* CTA card — premium dark */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.7, ease }}
        style={{
          marginTop: auditId ? '0' : '48px', padding: '48px 40px',
          background: 'linear-gradient(135deg, #1A1A1A 0%, #2D1A0A 50%, #3D1F0A 100%)',
          borderRadius: '24px', border: '1px solid rgba(255,107,0,0.3)',
          textAlign: 'center', maxWidth: '700px',
          margin: auditId ? '0 auto' : '48px auto 0',
          position: 'relative', overflow: 'hidden',
          boxShadow: '0 0 60px rgba(255,107,0,0.15), 0 20px 40px rgba(0,0,0,0.3)',
        }}
      >
        {/* Radial glow behind headline */}
        <span aria-hidden style={{
          position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
          width: '320px', height: '220px', pointerEvents: 'none',
          background: 'radial-gradient(ellipse, rgba(255,107,0,0.1) 0%, transparent 70%)',
        }} />

        {/* Decorative sparkles */}
        <span aria-hidden className="wd-audit-sparkle" style={{
          position: 'absolute', top: '20px', left: '24px',
          fontSize: '22px', color: ORANGE,
        }}>✦</span>
        <span aria-hidden className="wd-audit-sparkle" style={{
          position: 'absolute', bottom: '20px', right: '24px',
          fontSize: '22px', color: ORANGE,
          animationDelay: '1.5s',
        }}>✦</span>

        {/* Before / After mini preview */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: '24px', marginBottom: '24px', position: 'relative',
        }}>
          {/* BEFORE mockup */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '120px', height: '80px', borderRadius: '8px',
              background: '#2A2A2A', border: '1px solid rgba(239,68,68,0.3)',
              position: 'relative', overflow: 'hidden',
              filter: 'blur(0.5px)', opacity: 0.7,
            }}>
              {/* PageSpeed circle */}
              <div style={{
                position: 'absolute', top: '6px', right: '6px',
                width: '22px', height: '22px', borderRadius: '50%',
                border: '2px solid #EF4444', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontFamily: mono, fontSize: '8px', fontWeight: 700, color: '#EF4444' }}>23</span>
              </div>
              {/* Fake text lines */}
              <div style={{ padding: '10px 8px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <div style={{ width: '60%', height: '4px', borderRadius: '2px', background: 'rgba(255,255,255,0.15)' }} />
                <div style={{ width: '80%', height: '3px', borderRadius: '2px', background: 'rgba(255,255,255,0.1)' }} />
                <div style={{ width: '45%', height: '3px', borderRadius: '2px', background: 'rgba(255,255,255,0.1)' }} />
                <div style={{ width: '70%', height: '3px', borderRadius: '2px', background: 'rgba(255,255,255,0.08)' }} />
              </div>
            </div>
            <span style={{ fontFamily: font, fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>Teď</span>
          </div>

          {/* Arrow */}
          <motion.span
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ fontSize: '24px', color: ORANGE, flexShrink: 0 }}
          >
            →
          </motion.span>

          {/* AFTER mockup */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '120px', height: '80px', borderRadius: '8px',
              background: '#1A1A1A', border: '1px solid rgba(255,107,0,0.3)',
              position: 'relative', overflow: 'hidden',
              boxShadow: '0 0 15px rgba(255,107,0,0.1)',
            }}>
              {/* PageSpeed circle */}
              <div style={{
                position: 'absolute', top: '6px', right: '6px',
                width: '22px', height: '22px', borderRadius: '50%',
                border: '2px solid #22C55E', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontFamily: mono, fontSize: '8px', fontWeight: 700, color: '#22C55E' }}>98</span>
              </div>
              {/* Clean layout lines */}
              <div style={{ padding: '10px 8px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <div style={{ width: '75%', height: '5px', borderRadius: '2px', background: 'rgba(255,255,255,0.35)' }} />
                <div style={{ width: '50%', height: '3px', borderRadius: '2px', background: 'rgba(255,255,255,0.15)' }} />
                <div style={{ width: '40%', height: '3px', borderRadius: '2px', background: 'rgba(255,255,255,0.15)' }} />
                {/* Mini CTA button */}
                <div style={{ width: '40%', height: '8px', borderRadius: '3px', background: ORANGE, marginTop: '2px', opacity: 0.8 }} />
              </div>
            </div>
            <span style={{ fontFamily: font, fontSize: '11px', color: 'rgba(255,255,255,0.6)' }}>S námi</span>
          </div>
        </div>

        <p style={{
          fontFamily: font, fontSize: 'clamp(28px, 3.5vw, 36px)', fontWeight: 700,
          color: '#FFFFFF', margin: '0 0 8px', position: 'relative',
        }}>
          {(() => {
            const heading = t.audit.cta.heading;
            const scoreMatch = heading.match(/(9\+\/10)/);
            if (!scoreMatch) return heading;
            const idx = heading.indexOf(scoreMatch[1]);
            return (
              <>
                {heading.slice(0, idx)}
                <span style={{ color: ORANGE }}>{scoreMatch[1]}</span>
                {heading.slice(idx + scoreMatch[1].length)}
              </>
            );
          })()}
        </p>
        <p style={{
          fontFamily: font, fontSize: '15px', color: 'rgba(255,255,255,0.6)',
          margin: '0 0 28px', lineHeight: 1.6, position: 'relative',
        }}>
          {t.audit.cta.subheading}
        </p>
        <motion.a
          href="#cenik"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onMouseEnter={() => setBtnHovered(true)}
          onMouseLeave={() => setBtnHovered(false)}
          className="wd-audit-cta-btn"
          style={{
            display: 'inline-block', position: 'relative',
            fontFamily: font, fontSize: '17px', fontWeight: 600,
            color: '#FFFFFF',
            background: 'linear-gradient(135deg, #FF6B00, #FF8533)',
            borderRadius: '12px', padding: '16px 40px',
            textDecoration: 'none', cursor: 'pointer',
            transition: 'box-shadow 0.25s ease',
            boxShadow: btnHovered
              ? '0 8px 28px rgba(255,107,0,0.5)'
              : '0 4px 20px rgba(255,107,0,0.4)',
            overflow: 'hidden',
          }}
        >
          {/* Shine overlay */}
          <span className="wd-audit-shine" style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'linear-gradient(90deg, transparent 30%, rgba(255,255,255,0.25) 50%, transparent 70%)',
            backgroundSize: '200% 100%',
          }} />
          <span style={{ position: 'relative' }}>{t.audit.cta.button}</span>
        </motion.a>
      </motion.div>

      <style>{`
        .wd-audit-shine {
          animation: wdAuditShine 1.2s ease 0.5s forwards;
          background-position: 200% center;
        }
        @keyframes wdAuditShine {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        .wd-audit-sparkle {
          animation: wdSparkPulse 3s ease-in-out infinite;
        }
        @keyframes wdSparkPulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </motion.div>
  );
}
