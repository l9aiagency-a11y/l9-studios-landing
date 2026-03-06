'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

/* ─── Count-up hook ─── */
function useCountUp(target: number, inView: boolean, duration = 1200) {
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const start = performance.now();
    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration]);

  return value;
}

/* ─── Stat box with count-up ─── */
function StatBox({ num, unit, label, inView }: { num: string; unit: string; label: string; inView: boolean }) {
  // Parse numeric part from num (e.g. "14" → 14, "70%" → 70, "24h" → 24, "100%" → 100)
  const numericMatch = num.match(/(\d+)/);
  const numericTarget = numericMatch ? parseInt(numericMatch[1], 10) : 0;
  const prefix = num.match(/^(\D+)/)?.[1] || '';
  const suffix = num.replace(/^\D*\d+/, ''); // everything after the number in num

  const counted = useCountUp(numericTarget, inView, 1400);

  return (
    <div style={{
      borderRadius: '14px',
      backgroundColor: 'rgba(255,107,0,0.08)',
      border: '1px solid rgba(255,107,0,0.18)',
      padding: '14px',
      textAlign: 'center',
    }}>
      <p style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '22px', fontWeight: 800,
        color: '#FF8C00', letterSpacing: '-0.5px', lineHeight: 1,
        marginBottom: '4px',
      }}>
        {prefix}{counted}{suffix}{unit}
      </p>
      <p style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: '11px', color: 'rgba(255,255,255,0.45)',
        lineHeight: 1.4,
      }}>
        {label}
      </p>
    </div>
  );
}

/* ─── Main export ─────────────────────────────────────────── */
export default function WDFinalCTA() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });

  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 });

  const [form, setForm] = useState({ name: '', email: '', currentWeb: '', annoyance: '' });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputStyle = (field: string) => ({
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    border: `1.5px solid ${focused === field ? '#FF6B00' : 'rgba(255,255,255,0.1)'}`,
    backgroundColor: focused === field ? 'rgba(255,107,0,0.06)' : 'rgba(255,255,255,0.05)',
    fontFamily: "'Inter', sans-serif",
    fontSize: '14px',
    color: '#FFFFFF',
    outline: 'none',
    transition: 'border-color 0.22s ease, background-color 0.22s ease, box-shadow 0.22s ease',
    boxSizing: 'border-box' as const,
    boxShadow: focused === field ? '0 0 0 3px rgba(255,107,0,0.1)' : 'none',
  });

  return (
    <section
      id="kontakt"
      ref={sectionRef}
      style={{
        padding: '80px 24px 64px',
        backgroundColor: '#0C0C0F',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Glow orbs */}
      <div style={{
        position: 'absolute', top: '-80px', left: '50%', transform: 'translateX(-50%)',
        width: '700px', height: '500px',
        background: 'radial-gradient(ellipse, rgba(255,107,0,0.12) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-100px', left: '10%',
        width: '400px', height: '400px',
        background: 'radial-gradient(ellipse, rgba(255,107,0,0.08) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      {/* Subtle grid texture */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1080px', margin: '0 auto', position: 'relative' }}>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginBottom: '56px' }}
        >
          <h2 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(30px, 5vw, 52px)',
            fontWeight: 800,
            color: '#FFFFFF',
            lineHeight: 1.1,
            letterSpacing: '-1.5px',
            marginBottom: '16px',
          }}>
            {t.finalCta.heading}
            <span style={{
              background: 'linear-gradient(90deg, #FF6B00, #FF8C00, #FFAA00, #FF6B00)',
              backgroundSize: '300% 300%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'wdCtaGrad 3.5s ease-in-out infinite',
              display: 'inline-block',
              textShadow: '0 0 30px rgba(255,107,0,0.3)',
            }}>
              {t.finalCta.headingAccent}
            </span>
          </h2>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(14px, 2vw, 17px)',
            color: 'rgba(255,255,255,0.45)',
            maxWidth: '500px', margin: '0 auto', lineHeight: 1.7,
          }}>
            {t.finalCta.subheading}
          </p>
        </motion.div>

        {/* Trust signals row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
          style={{
            display: 'flex', justifyContent: 'center', flexWrap: 'wrap',
            gap: '12px', marginBottom: '52px',
          }}
        >
          {t.finalCta.signals.map((s) => (
            <div key={s.label} style={{
              display: 'inline-flex', alignItems: 'center', gap: '7px',
              padding: '7px 14px',
              borderRadius: '100px',
              backgroundColor: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}>
              <span style={{ fontSize: '13px' }}>{s.icon}</span>
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '12px', fontWeight: 600,
                color: 'rgba(255,255,255,0.6)',
              }}>
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Main layout: form + contact */}
        <div className="wd-cta-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start' }}>

          {/* LEFT: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{
              borderRadius: '24px',
              backgroundColor: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              padding: '32px',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 1px 3px rgba(0,0,0,0.2), 0 8px 24px rgba(0,0,0,0.15)',
            }}>
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  style={{ textAlign: 'center', padding: '24px 0' }}
                >
                  <div style={{
                    width: '56px', height: '56px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, #FF6B00, #FFAA00)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 16px',
                    fontSize: '24px', color: '#fff',
                  }}>
                    ✓
                  </div>
                  <h3 style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '20px', fontWeight: 800,
                    color: '#FFFFFF', marginBottom: '8px',
                  }}>
                    {t.finalCta.sentTitle}
                  </h3>
                  <p style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px', color: 'rgba(255,255,255,0.5)',
                    lineHeight: 1.6,
                  }}>
                    {t.finalCta.sentText}
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <h3 style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '18px', fontWeight: 800,
                    color: '#FFFFFF', marginBottom: '4px',
                    letterSpacing: '-0.3px',
                  }}>
                    {t.finalCta.formTitle}
                  </h3>

                  <div className="wd-form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div>
                      <label style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.07em', textTransform: 'uppercase' as const, display: 'block', marginBottom: '6px' }}>
                        {t.finalCta.labelName}
                      </label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        onFocus={() => setFocused('name')}
                        onBlur={() => setFocused(null)}
                        placeholder={t.finalCta.placeholderName}
                        style={inputStyle('name')}
                      />
                    </div>
                    <div>
                      <label style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.07em', textTransform: 'uppercase' as const, display: 'block', marginBottom: '6px' }}>
                        {t.finalCta.labelEmail}
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        onFocus={() => setFocused('email')}
                        onBlur={() => setFocused(null)}
                        placeholder={t.finalCta.placeholderEmail}
                        style={inputStyle('email')}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.07em', textTransform: 'uppercase' as const, display: 'block', marginBottom: '6px' }}>
                      {t.finalCta.labelCurrentWeb}
                    </label>
                    <input
                      type="url"
                      value={form.currentWeb}
                      onChange={(e) => setForm({ ...form, currentWeb: e.target.value })}
                      onFocus={() => setFocused('currentWeb')}
                      onBlur={() => setFocused(null)}
                      placeholder={t.finalCta.placeholderCurrentWeb}
                      style={inputStyle('currentWeb')}
                    />
                  </div>

                  <div>
                    <label style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 600, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.07em', textTransform: 'uppercase' as const, display: 'block', marginBottom: '6px' }}>
                      {t.finalCta.labelAnnoyance}
                    </label>
                    <textarea
                      value={form.annoyance}
                      onChange={(e) => setForm({ ...form, annoyance: e.target.value })}
                      onFocus={() => setFocused('annoyance')}
                      onBlur={() => setFocused(null)}
                      placeholder={t.finalCta.placeholderAnnoyance}
                      rows={4}
                      style={{
                        ...inputStyle('annoyance'),
                        resize: 'none' as const,
                        lineHeight: 1.6,
                      }}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      padding: '14px 28px',
                      borderRadius: '12px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #FF6B00, #FF8C00)',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '14px', fontWeight: 700,
                      color: '#FFFFFF', cursor: 'pointer',
                      letterSpacing: '0.02em',
                      boxShadow: '0 4px 20px rgba(255,107,0,0.35)',
                      animation: 'wdCtaPulse 2s infinite',
                    }}
                  >
                    {t.finalCta.submitBtn}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>

          {/* RIGHT: Contact info + stats */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
          >
            {/* Contact details */}
            <div style={{
              borderRadius: '20px',
              backgroundColor: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              padding: '24px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
            }}>
              <h3 style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '15px', fontWeight: 800,
                color: '#FFFFFF', marginBottom: '16px',
                letterSpacing: '-0.2px',
              }}>
                {t.finalCta.contactTitle}
              </h3>

              {t.finalCta.contactItems.map((item) => (
                <div key={item.label} style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                }}>
                  <span style={{ fontSize: '16px', width: '24px', textAlign: 'center' }}>{item.icon}</span>
                  <div>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.07em', textTransform: 'uppercase' as const, marginBottom: '2px' }}>
                      {item.label}
                    </p>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats row with count-up */}
            <div ref={statsRef} className="wd-form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {t.finalCta.stats.map((s) => (
                <StatBox
                  key={s.label}
                  num={s.num}
                  unit={s.unit}
                  label={s.label}
                  inView={statsInView}
                />
              ))}
            </div>

            {/* Logo + tagline */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '14px',
              padding: '16px 20px',
              borderRadius: '16px',
              backgroundColor: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cerne logo bez pozadi.png"
                alt="L9 Studios"
                style={{ height: '36px', width: 'auto', filter: 'brightness(0) invert(1)', opacity: 0.85 }}
              />
              <div>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.8)' }}>
                  L9 AI Studios
                </p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.35)', lineHeight: 1.4 }}>
                  {t.finalCta.tagline}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>

      <style>{`
        @keyframes wdCtaGrad {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes wdCtaPulse {
          0%   { box-shadow: 0 4px 20px rgba(255,107,0,0.35), 0 0 0 0 rgba(255,107,0,0.4); }
          70%  { box-shadow: 0 4px 20px rgba(255,107,0,0.35), 0 0 0 12px rgba(255,107,0,0); }
          100% { box-shadow: 0 4px 20px rgba(255,107,0,0.35), 0 0 0 0 rgba(255,107,0,0); }
        }
        @media (max-width: 768px) {
          .wd-cta-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .wd-form-row { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .wd-cta-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
          .wd-form-row { grid-template-columns: 1fr !important; }
        }
        #kontakt input::placeholder, #kontakt textarea::placeholder { color: rgba(255,255,255,0.25); }
        #kontakt input:focus, #kontakt textarea:focus {
          border-color: #FF6B00 !important;
          box-shadow: 0 0 0 3px rgba(255,107,0,0.1) !important;
        }
      `}</style>
    </section>
  );
}
