'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

/* ─── CSS ────────────────────────────────────────────────── */
const CSS = `
@keyframes wdMarquee {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
@keyframes wdPulse {
  0%, 100% { opacity: 0.6; transform: scale(1); }
  50%       { opacity: 1;   transform: scale(1.12); }
}
@media (max-width: 640px) {
  .wd-sp-cards > * {
    flex: 1 1 100% !important;
    min-width: 0 !important;
  }
}
`;

/* ─── Google logo ────────────────────────────────────────── */
function GoogleLogo({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

/* ─── Marquee logo strip ─────────────────────────────────── */
const LOGOS = ['STAVEKO', 'KRÁSA+', 'FINOVA', 'DŘEVOMIX', 'PRESTO'];

function LogoItem({ name }: { name: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '10px 32px',
        flexShrink: 0,
        cursor: 'default',
      }}
    >
      <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
        <rect width="18" height="18" rx="4"
          fill={hovered ? '#1A1A1A' : '#D1D5DB'}
          style={{ transition: 'fill 0.25s' }} />
        <rect x="3" y="7" width="12" height="2" rx="1"
          fill={hovered ? '#fff' : '#9CA3AF'}
          style={{ transition: 'fill 0.25s' }} />
        <rect x="5" y="11" width="8" height="2" rx="1"
          fill={hovered ? '#fff' : '#9CA3AF'}
          style={{ transition: 'fill 0.25s' }} />
        <rect x="6" y="3" width="6" height="2" rx="1"
          fill={hovered ? '#fff' : '#9CA3AF'}
          style={{ transition: 'fill 0.25s' }} />
      </svg>
      <span style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: '12px',
        fontWeight: 700,
        letterSpacing: '2px',
        textTransform: 'uppercase' as const,
        color: hovered ? '#1A1A1A' : '#C4C4C4',
        transition: 'color 0.25s',
      }}>
        {name}
      </span>
    </div>
  );
}

function MarqueeStrip() {
  const doubled = [...LOGOS, ...LOGOS];
  return (
    <div style={{
      position: 'relative',
      overflow: 'hidden',
      borderTop: '1px solid rgba(0,0,0,0.06)',
      borderBottom: '1px solid rgba(0,0,0,0.06)',
      padding: '16px 0',
      /* fade edges */
      maskImage: 'linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)',
      WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)',
    }}>
      <div style={{
        display: 'flex',
        width: 'max-content',
        animation: 'wdMarquee 22s linear infinite',
      }}>
        {doubled.map((name, i) => <LogoItem key={i} name={name} />)}
      </div>
    </div>
  );
}

/* ─── Animated stars (stagger reveal) ───────────────────── */
function Stars({ inView, delay = 0 }: { inView: boolean; delay?: number }) {
  return (
    <div style={{ display: 'flex', gap: '4px', marginBottom: '18px' }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.svg
          key={i}
          width="16" height="16" viewBox="0 0 20 20" fill="#FF6B00"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.3, delay: delay + i * 0.06, type: 'spring', stiffness: 300 }}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </motion.svg>
      ))}
    </div>
  );
}

/* ─── Testimonial data ───────────────────────────────────── */
type Part = { text: string; highlight?: boolean };

/* ─── Single testimonial card ────────────────────────────── */
type Testimonial = { initials: string; photo?: string; parts: readonly Part[]; author: string; role: string; service: string; tag: string };
function Card({ t, index }: { t: Testimonial; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.12 });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      whileHover={{ y: -8, transition: { type: 'spring', stiffness: 340, damping: 24 } }}
      transition={{ duration: 0.55, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: '1 1 280px',
        minWidth: 0,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#FFFFFF',
        borderRadius: '20px',
        padding: '32px',
        boxShadow: hovered
          ? '0 24px 64px rgba(0,0,0,0.13), 0 2px 8px rgba(0,0,0,0.06)'
          : '0 2px 16px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)',
        transition: 'box-shadow 0.35s ease',
        borderTop: '3px solid #FF6B00',
        overflow: 'hidden',
      }}
    >
      {/* Bg quote */}
      <span style={{
        position: 'absolute',
        bottom: '-20px',
        right: '16px',
        fontFamily: 'Georgia, serif',
        fontSize: '140px',
        lineHeight: 1,
        color: '#FF6B00',
        opacity: 0.045,
        pointerEvents: 'none',
        userSelect: 'none',
      }}>"</span>

      {/* Tag pill */}
      <div style={{ marginBottom: '20px' }}>
        <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          padding: '4px 10px',
          borderRadius: '100px',
          backgroundColor: 'rgba(255,107,0,0.08)',
          fontFamily: "'Inter', sans-serif",
          fontSize: '11px',
          fontWeight: 600,
          color: '#FF6B00',
          letterSpacing: '0.3px',
        }}>
          {t.tag}
        </span>
      </div>

      <Stars inView={inView} delay={index * 0.14 + 0.2} />

      {/* Quote */}
      <p style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: 'clamp(14px, 1.4vw, 16px)',
        fontWeight: 400,
        lineHeight: 1.78,
        color: '#374151',
        flex: 1,
        marginBottom: '28px',
      }}>
        {t.parts.map((part, i) =>
          part.highlight
            ? <strong key={i} style={{ color: '#FF6B00', fontWeight: 700 }}>{part.text}</strong>
            : <span key={i}>{part.text}</span>
        )}
      </p>

      {/* Divider */}
      <div style={{
        height: '1px',
        backgroundColor: 'rgba(0,0,0,0.06)',
        marginBottom: '20px',
      }} />

      {/* Author */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{
          width: '46px',
          height: '46px',
          borderRadius: '50%',
          flexShrink: 0,
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: "'Inter', sans-serif",
          fontSize: '14px',
          fontWeight: 800,
          color: '#FFFFFF',
          background: t.photo ? 'transparent' : 'linear-gradient(135deg, #FF6B00 0%, #FFAA5C 100%)',
          boxShadow: '0 4px 12px rgba(255,107,0,0.35)',
        }}>
          {t.photo
            ? <img src={t.photo} alt={t.author} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : t.initials
          }
        </div>
        <div style={{ flex: 1 }}>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '14px',
            fontWeight: 700,
            color: '#111827',
            lineHeight: 1.3,
          }}>
            {t.author}
          </p>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '12px',
            color: '#9CA3AF',
            marginTop: '2px',
            lineHeight: 1.4,
          }}>
            {t.role}
          </p>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '11px',
            color: '#FF6B00',
            fontWeight: 600,
            marginTop: '4px',
            lineHeight: 1.3,
          }}>
            {t.service}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Trust pills ────────────────────────────────────────── */
function TrustBar() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' }}
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        marginTop: '44px',
      }}
    >
      {t.socialProof.trustPills.map((pill, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 8 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.45 + i * 0.08, ease: 'easeOut' }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '8px 18px',
            borderRadius: '100px',
            border: '1px solid rgba(0,0,0,0.1)',
            backgroundColor: '#FFFFFF',
            fontFamily: "'Inter', sans-serif",
            fontSize: '13px',
            fontWeight: 500,
            color: '#374151',
            whiteSpace: 'nowrap',
            boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
          }}
        >
          {pill}
        </motion.span>
      ))}
    </motion.div>
  );
}

/* ─── Main export ────────────────────────────────────────── */
export default function WDSocialProof() {
  const { t } = useLanguage();
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.3 });

  return (
    <>
      <style>{CSS}</style>

      {/* ── Marquee — directly under hero rings ── */}
      <div style={{
        background: 'linear-gradient(180deg, #FFF8F0 0%, #FAFAFA 100%)',
        paddingTop: '40px',
      }}>
        <MarqueeStrip />
      </div>

      {/* ── Testimonials ── */}
      <section
        id="social-proof"
        style={{
          backgroundColor: '#FAFAFA',
          padding: 'clamp(64px, 8vw, 96px) 24px clamp(72px, 9vw, 108px)',
        }}
      >
        <div style={{ maxWidth: '1120px', margin: '0 auto' }}>

          {/* Heading */}
          <motion.div
            ref={headingRef}
            initial={{ opacity: 0, y: 24 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ textAlign: 'center', marginBottom: '60px' }}
          >
            <h2 style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 800,
              letterSpacing: '-1.5px',
              color: '#111827',
              lineHeight: 1.2,
              marginBottom: '16px',
            }}>
              {t.socialProof.heading}
            </h2>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(15px, 1.8vw, 18px)',
              color: '#6B7280',
              maxWidth: '500px',
              margin: '0 auto',
              lineHeight: 1.65,
            }}>
              {t.socialProof.subheading}
            </p>
          </motion.div>

          {/* Cards */}
          <div className="wd-sp-cards" style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '20px',
            alignItems: 'stretch',
          }}>
            {t.socialProof.testimonials.map((item, i) => (
              <Card key={item.initials} t={item} index={i} />
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
