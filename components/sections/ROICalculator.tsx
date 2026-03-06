'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import FadeUp from '@/components/ui/FadeUp';
import { useLanguage } from '@/lib/i18n';
import { GlassButton } from '@/components/ui/glass-button';

function useAnimatedNumber(target: number, duration = 400) {
  const [display, setDisplay] = useState(target);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const fromRef = useRef(target);

  useEffect(() => {
    const from = fromRef.current;
    if (from === target) return;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    startRef.current = null;

    const step = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const progress = Math.min((ts - startRef.current) / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + (target - from) * eased));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        fromRef.current = target;
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [target, duration]);

  return display;
}

const EUR_TO_CZK = 25;

export default function ROICalculator() {
  const { t, lang } = useLanguage();
  const isCzech = lang === 'cs';
  const isGerman = lang === 'de';

  const [hourlyRate, setHourlyRate] = useState(50);
  const [hoursPerWeek, setHoursPerWeek] = useState(10);

  const monthlyLossEur = hourlyRate * hoursPerWeek * 4;
  const yearlySavingsEur = monthlyLossEur * 12;

  const monthlyLoss = isCzech ? monthlyLossEur * EUR_TO_CZK : monthlyLossEur;
  const yearlySavings = isCzech ? yearlySavingsEur * EUR_TO_CZK : yearlySavingsEur;

  const animatedMonthly = useAnimatedNumber(monthlyLoss);
  const animatedYearly = useAnimatedNumber(yearlySavings);

  const rate1 = ((hourlyRate - 10) / (150 - 10)) * 100;
  const rate2 = ((hoursPerWeek - 1) / (40 - 1)) * 100;

  return (
    <section
      id="roi-calculator"
      style={{
        padding: '96px 24px',
        backgroundColor: '#050505',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <style>{`
        .roi-slider {
          -webkit-appearance: none;
          width: 100%;
          height: 6px;
          border-radius: 100px;
          background: linear-gradient(
            90deg,
            #0077FF 0%,
            #818cf8 var(--val, 0%),
            rgba(255,255,255,0.07) var(--val, 0%)
          );
          outline: none;
          cursor: pointer;
          transition: filter 0.2s;
        }
        .roi-slider:hover {
          filter: drop-shadow(0 0 8px rgba(0,119,255,0.55));
        }
        .roi-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #ffffff;
          border: 2.5px solid #0077FF;
          box-shadow: 0 0 0 4px rgba(0,119,255,0.12), 0 2px 10px rgba(0,0,0,0.5);
          cursor: pointer;
          transition: transform 0.15s, box-shadow 0.15s, border-color 0.15s;
        }
        .roi-slider::-webkit-slider-thumb:hover,
        .roi-slider:active::-webkit-slider-thumb {
          transform: scale(1.25);
          border-color: #818cf8;
          box-shadow: 0 0 0 6px rgba(129,140,248,0.2), 0 0 20px rgba(0,119,255,0.7);
        }
        .roi-slider::-moz-range-thumb {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #ffffff;
          border: 2.5px solid #0077FF;
          box-shadow: 0 0 0 4px rgba(0,119,255,0.12), 0 2px 10px rgba(0,0,0,0.5);
          cursor: pointer;
          transition: transform 0.15s, box-shadow 0.15s;
        }
        .roi-result-box {
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .roi-result-box:hover {
          transform: translateY(-3px);
        }
        .roi-result-lost:hover {
          box-shadow: 0 12px 40px rgba(220, 38, 38, 0.15);
          border-color: rgba(239, 68, 68, 0.45) !important;
        }
        .roi-result-saved:hover {
          box-shadow: 0 12px 40px rgba(52, 211, 153, 0.15);
          border-color: rgba(52, 211, 153, 0.45) !important;
        }
        .shiny-cta.roi-shiny-green {
          --shiny-cta-highlight: #2ed573;
          --shiny-cta-highlight-subtle: #34d399;
        }
        @media (max-width: 480px) {
          .roi-results-grid {
            grid-template-columns: 1fr !important;
          }
          .roi-card-pad {
            padding: 24px !important;
          }
        }
      `}</style>

      {/* Background radial glow behind card */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '900px',
          height: '600px',
          background: 'radial-gradient(ellipse at center, rgba(0,119,255,0.09) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '700px', margin: '0 auto', position: 'relative' }}>
        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <FadeUp>
            <p className="section-label" style={{ justifyContent: 'center' }}>{t('roi.label')}</p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                fontSize: 'clamp(28px, 4vw, 48px)',
                letterSpacing: '-1.5px',
                background: 'linear-gradient(135deg, #ffffff 40%, #71717a)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {t('roi.heading')}
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '15px', color: '#71717a', marginTop: '12px' }}>
              {t('roi.sub')}
            </p>
          </FadeUp>
        </div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
          viewport={{ once: true }}
          className="roi-card-pad"
          style={{
            background: 'linear-gradient(160deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
            backdropFilter: 'blur(32px)',
            WebkitBackdropFilter: 'blur(32px)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '24px',
            padding: '40px',
            boxShadow: '0 0 0 1px rgba(255,255,255,0.04) inset, 0 0 30px rgba(0,0,0,0.5), 0 40px 80px rgba(0,0,0,0.4), 0 0 80px rgba(0,119,255,0.04)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Top accent line */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent 0%, rgba(0,119,255,0.5) 30%, rgba(129,140,248,0.5) 70%, transparent 100%)' }} />

          {/* Slider 1 */}
          <div style={{ marginBottom: '40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '16px' }}>
              <label style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 500, color: '#a1a1aa' }}>
                {t('roi.hourlyRate')}
              </label>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '20px', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.5px' }}>
                {isCzech ? `${(hourlyRate * EUR_TO_CZK).toLocaleString('cs-CZ')} Kč/h` : `${hourlyRate} €/h`}
              </span>
            </div>
            <input
              type="range"
              className="roi-slider"
              min={10}
              max={150}
              step={5}
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value))}
              style={{ '--val': `${rate1}%` } as React.CSSProperties}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.28)' }}>{isCzech ? '250 Kč' : '10 €'}</span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.28)' }}>{isCzech ? '3 750 Kč' : '150 €'}</span>
            </div>
          </div>

          {/* Slider 2 */}
          <div style={{ marginBottom: '48px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '16px' }}>
              <label style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', fontWeight: 500, color: '#a1a1aa' }}>
                {t('roi.hoursPerWeek')}
              </label>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '20px', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.5px' }}>
                {hoursPerWeek} {t('roi.hPerWeek')}
              </span>
            </div>
            <input
              type="range"
              className="roi-slider"
              min={1}
              max={40}
              step={1}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value))}
              style={{ '--val': `${rate2}%` } as React.CSSProperties}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.28)' }}>1 h</span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.28)' }}>40 h</span>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', marginBottom: '32px' }} />

          {/* Results */}
          <div className="roi-results-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {/* Lost — muted/subtle */}
            <div
              className="roi-result-box roi-result-lost"
              style={{
                position: 'relative',
                overflow: 'hidden',
                background: 'rgba(239,68,68,0.04)',
                border: '1px solid rgba(239,68,68,0.18)',
                borderRadius: '16px',
                padding: '22px 20px',
                textAlign: 'center',
              }}
            >
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: 'rgba(252,165,165,0.4)',
                marginBottom: '10px',
              }}>
                {t('roi.lostPerMonth')}
              </p>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(22px, 3.5vw, 30px)',
                fontWeight: 700,
                color: 'rgba(239,68,68,0.7)',
                letterSpacing: '-1px',
                lineHeight: 1,
              }}>
                {isCzech ? `${animatedMonthly.toLocaleString('cs-CZ')} Kč` : `${animatedMonthly.toLocaleString('en-US')} €`}
              </p>
            </div>

            {/* Saved — dominant/glowing */}
            <div
              className="roi-result-box roi-result-saved"
              style={{
                position: 'relative',
                overflow: 'hidden',
                background: 'radial-gradient(ellipse at 50% 0%, rgba(52,211,153,0.14) 0%, rgba(52,211,153,0.04) 60%, transparent 100%)',
                border: '1px solid rgba(52,211,153,0.35)',
                borderRadius: '16px',
                padding: '22px 20px',
                textAlign: 'center',
                boxShadow: '0 0 32px rgba(52,211,153,0.08), inset 0 1px 0 rgba(52,211,153,0.2)',
              }}
            >
              {/* Top accent line */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(52,211,153,0.6), transparent)' }} />
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: 'rgba(110,231,183,0.7)',
                marginBottom: '10px',
              }}>
                {t('roi.savedPerYear')}
              </p>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(24px, 4vw, 36px)',
                fontWeight: 800,
                color: '#34d399',
                letterSpacing: '-1px',
                lineHeight: 1,
                textShadow: '0 0 24px rgba(52,211,153,0.4)',
              }}>
                {isCzech ? `${animatedYearly.toLocaleString('cs-CZ')} Kč` : `${animatedYearly.toLocaleString('en-US')} €`}
              </p>
            </div>
          </div>

          {/* ROI line */}
          <p style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '13px',
            color: 'rgba(255,255,255,0.4)',
            textAlign: 'center',
            marginTop: '20px',
          }}>
            {t('roi.roiNote')} <span style={{ color: '#f0f0f5', fontWeight: 700, fontSize: '16px' }}>{isCzech ? Math.round(monthlyLoss / 1000) : Math.round(monthlyLossEur / 40)}×</span>
          </p>

          {/* Dynamic CTA */}
          <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'center' }}>
            <a href="#pricing" style={{ textDecoration: 'none' }}>
              <GlassButton>
                {t('roi.ctaBtn')}
              </GlassButton>
            </a>
          </div>

          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '11px',
            color: 'rgba(255,255,255,0.2)',
            textAlign: 'center',
            marginTop: '16px',
          }}>
            {t('roi.note')}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
