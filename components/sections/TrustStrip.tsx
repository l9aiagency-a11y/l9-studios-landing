'use client';

import React from 'react';
import { useLanguage } from '@/lib/i18n';

export default function TrustStrip() {
  const { t } = useLanguage();

  const items = [
    { icon: '🔒', text: 'GDPR compliant' },
    { icon: '⚡', text: t('trustStrip.setup') },
    { icon: '📝', text: t('trustStrip.noContract') },
    { icon: '💬', text: t('trustStrip.support') },
  ];

  return (
    <div style={{ backgroundColor: '#050505', padding: '40px 24px' }}>
      <style>{`
        .trust-strip-grid {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0;
        }
        @media (max-width: 600px) {
          .trust-strip-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0;
          }
          .trust-divider { display: none !important; }
          .trust-item {
            border-bottom: 1px solid rgba(255,255,255,0.06);
            border-right: 1px solid rgba(255,255,255,0.06);
          }
          .trust-item:nth-child(2n) { border-right: none !important; }
          .trust-item:nth-child(n+3) { border-bottom: none !important; }
        }
      `}</style>
      <div className="trust-strip-grid">
        {items.map((item, i) => (
          <React.Fragment key={item.text}>
            <div
              className="trust-item"
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '12px 32px',
                justifyContent: 'center',
              }}
            >
              <span style={{ fontSize: '14px' }}>{item.icon}</span>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '12px',
                textTransform: 'uppercase',
                letterSpacing: '1.5px',
                color: 'rgba(255,255,255,0.35)',
                whiteSpace: 'nowrap',
              }}>
                {item.text}
              </span>
            </div>
            {i < items.length - 1 && (
              <div
                key={`div-${i}`}
                className="trust-divider"
                style={{ width: '1px', height: '20px', backgroundColor: 'rgba(255,255,255,0.06)', flexShrink: 0 }}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
