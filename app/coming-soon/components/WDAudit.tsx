'use client';

import React, { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import AuditInput from './audit/AuditInput';
import AuditResults from './audit/AuditResults';
import AuditCTA from './audit/AuditCTA';
import { DEMO_AUDIT } from './audit/demoData';
import type { AuditData } from './audit/demoData';

const ease = [0.22, 1, 0.36, 1] as const;
const font = "'Inter', sans-serif";
const ORANGE = '#FF6B00';

type AuditState = 'idle' | 'loading' | 'streaming' | 'complete' | 'error';

interface AuditAPIResponse {
  url: string;
  auditId?: string;
  screenshots: { desktop: string; mobile: string };
  audit: {
    language: string;
    overall: number;
    summary: string;
    categories: { key: string; label: string; score: number; recommendation: string }[];
  };
}

function apiToAuditData(res: AuditAPIResponse): AuditData {
  const icons: Record<string, string> = {
    design: '🎨', ux: '🧭', mobile: '📱', seo: '🔍',
    content: '✍️', cta: '🎯', speed: '⚡',
  };
  return {
    url: (() => { try { return new URL(res.url).hostname.replace(/^www\./, ''); } catch { return res.url.replace(/^https?:\/\//, ''); } })(),
    overall: res.audit.overall,
    summary: res.audit.summary,
    categories: res.audit.categories.map((c) => ({
      ...c,
      icon: icons[c.key] || '📊',
    })),
  };
}

export default function WDAudit() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const { t } = useLanguage();
  const [state, setState] = useState<AuditState>('idle');

  const translatedDemo = useMemo<AuditData>(() => ({
    ...DEMO_AUDIT,
    categories: DEMO_AUDIT.categories.map((cat, i) => ({
      ...cat,
      label: t.audit.demo.categories[i]?.label ?? cat.label,
      recommendation: t.audit.demo.categories[i]?.recommendation ?? cat.recommendation,
    })),
  }), [t]);

  const [auditData, setAuditData] = useState<AuditData>(translatedDemo);
  const [auditId, setAuditId] = useState<string | undefined>();
  const [isDemo, setIsDemo] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isDemo) setAuditData(translatedDemo);
  }, [translatedDemo, isDemo]);

  // Auto-start demo streaming when section enters viewport
  useEffect(() => {
    if (inView) {
      setState('streaming');
    }
  }, [inView]);

  // Whenever state becomes 'streaming', auto-transition to 'complete'
  useEffect(() => {
    if (state === 'streaming') {
      const timer = setTimeout(() => setState('complete'), 4500);
      return () => clearTimeout(timer);
    }
  }, [state]);

  const handleSubmit = useCallback(async (url: string) => {
    setState('loading');
    setError('');
    setIsDemo(false);
    setAuditId(undefined);

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || t.audit.errors.generic);
        setState('error');
        return;
      }

      const apiRes = data as AuditAPIResponse;
      setAuditData(apiToAuditData(apiRes));
      if (apiRes.auditId) setAuditId(apiRes.auditId);
      setState('streaming');
    } catch {
      setError(t.audit.errors.generic);
      setState('error');
    }
  }, [t]);

  return (
    <section
      ref={ref}
      id="audit"
      className="wd-audit-section"
      style={{
        background: `
          radial-gradient(ellipse at 30% 0%, rgba(255,107,0,0.04) 0%, rgba(250,250,250,0) 50%),
          radial-gradient(ellipse at 70% 100%, rgba(255,107,0,0.03) 0%, rgba(250,250,250,0) 50%),
          #FAFAFA
        `,
        padding: '80px 24px 48px',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Dotted grid overlay */}
      <div
        aria-hidden
        style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'radial-gradient(circle, #000 0.5px, transparent 0.5px)',
          backgroundSize: '24px 24px',
          opacity: 0.03,
        }}
      />


      <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative' }}>
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0, ease }}
          style={{ textAlign: 'center', marginBottom: '40px' }}
        >
          {/* Badge with shimmer */}
          <h2 style={{
            fontFamily: font, fontSize: 'clamp(28px, 4.5vw, 36px)',
            fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.5px',
            color: '#1a1a2e', margin: '0 0 12px',
          }}>
            {t.audit.heading}{' '}
            <span style={{ color: ORANGE }}>{t.audit.headingAccent}</span>
          </h2>

          <p style={{
            fontFamily: font, fontSize: '16px', color: '#888',
            lineHeight: 1.6, margin: '0 auto 20px', maxWidth: '520px',
          }}>
            {t.audit.subheading}
          </p>

          {/* Gradient divider line */}
          <div style={{
            width: '200px', height: '1px', margin: '0 auto',
            background: 'linear-gradient(90deg, transparent, rgba(255,107,0,0.3), transparent)',
          }} />
        </motion.div>

        {/* ── Input ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2, ease }}
          style={{ marginBottom: '48px' }}
        >
          <AuditInput
            onSubmit={handleSubmit}
            loading={state === 'loading'}
            error={error}
          />
        </motion.div>

        {/* URL label removed — redundant after user input */}

        {/* ── Loading skeleton ── */}
        {state === 'loading' && <LoadingSkeleton />}

        {/* ── Results ── */}
        {(state === 'streaming' || state === 'complete') && (
          <AuditResults
            data={auditData}
            streaming={state === 'streaming' || state === 'complete'}
          />
        )}

        {/* ── CTA ── */}
        <AuditCTA visible={state === 'complete'} auditId={auditId} />
      </div>

      <style>{`
        .wd-audit-badge {
          animation: wdAuditBadgeShimmer 3s ease infinite;
        }
        @keyframes wdAuditBadgeShimmer {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        @media (max-width: 768px) {
          .wd-audit-categories-grid {
            flex-direction: column !important;
          }
          .wd-audit-input-row {
            flex-direction: column !important;
          }
        }
      `}</style>
    </section>
  );
}

/* ── Loading skeleton ── */
function LoadingSkeleton() {
  const { t } = useLanguage();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      style={{ maxWidth: '800px', margin: '0 auto' }}
    >
      {/* Bar chart skeletons */}
      <div style={{ maxWidth: '600px', margin: '0 auto 32px' }}>
        {[0, 1].map((idx) => (
          <div key={idx} style={{ marginBottom: idx === 0 ? '24px' : '0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div className="wd-audit-shimmer-gradient" style={{ width: '80px', height: '14px', borderRadius: '7px' }} />
              <div className="wd-audit-shimmer-gradient" style={{ width: '50px', height: '14px', borderRadius: '7px' }} />
            </div>
            <div className="wd-audit-shimmer-gradient" style={{ width: '100%', height: '14px', borderRadius: '9999px' }} />
            {idx === 0 && <div style={{ borderTop: '1px dashed #eee', margin: '24px 0 0' }} />}
          </div>
        ))}
      </div>

      {/* Animated dots text */}
      <div style={{
        fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#999',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px',
        marginBottom: '24px',
      }}>
        <span>{t.audit.analyzing}</span>
        <span className="wd-audit-dots" />
      </div>

      {/* Category grid skeleton */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="wd-audit-shimmer-gradient" style={{
            width: '72px', height: '72px', borderRadius: '12px',
            border: '1px solid #eee',
          }} />
        ))}
      </div>

      {/* Category placeholders — gradient shimmer */}
      <div className="wd-audit-skeleton-columns" style={{ display: 'flex', gap: '16px' }}>
        {[0, 1].map((col) => (
          <div key={col} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {Array.from({ length: col === 0 ? 4 : 3 }).map((_, i) => (
              <div key={i} className="wd-audit-shimmer-gradient" style={{
                height: '68px', borderRadius: '14px',
                border: '1px solid #eee',
              }} />
            ))}
          </div>
        ))}
      </div>

      <style>{`
        .wd-audit-dots::after {
          content: '';
          animation: wdAuditDots 1.5s steps(4, end) infinite;
        }
        @keyframes wdAuditDots {
          0% { content: ''; }
          25% { content: '.'; }
          50% { content: '..'; }
          75% { content: '...'; }
        }
        .wd-audit-shimmer-gradient {
          background: linear-gradient(90deg, #f0f0f0 25%, #e8e8e8 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: wdAuditShimmerGrad 1.5s ease infinite;
        }
        @keyframes wdAuditShimmerGrad {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @media (max-width: 640px) {
          .wd-audit-skeleton-columns {
            flex-direction: column !important;
          }
        }
      `}</style>
    </motion.div>
  );
}
