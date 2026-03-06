'use client';

import AuditResults from '@/app/coming-soon/components/audit/AuditResults';
import type { AuditData } from '@/app/coming-soon/components/audit/demoData';

const font = "'Inter', sans-serif";
const mono = "'JetBrains Mono', monospace";
const ORANGE = '#FF6B00';

interface Props {
  data: AuditData;
}

export default function AuditPageClient({ data }: Props) {
  return (
    <div style={{ padding: '60px 24px 80px', maxWidth: '900px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <a
          href="/coming-soon"
          style={{
            fontFamily: font, fontSize: '20px', fontWeight: 700,
            color: ORANGE, textDecoration: 'none',
          }}
        >
          L9 Studios
        </a>
      </div>

      {/* Badge + Title */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center',
          background: 'rgba(255,107,0,0.1)',
          border: '1px solid rgba(255,107,0,0.2)',
          borderRadius: '20px', padding: '4px 12px', marginBottom: '16px',
        }}>
          <span style={{
            fontFamily: mono, fontSize: '12px', fontWeight: 600, color: ORANGE,
          }}>
            AI Audit
          </span>
        </div>

        <h1 style={{
          fontFamily: font, fontSize: 'clamp(24px, 4vw, 32px)',
          fontWeight: 700, lineHeight: 1.2, color: '#1a1a2e', margin: '0 0 8px',
        }}>
          Audit webu — <span style={{ color: ORANGE }}>{data.url}</span>
        </h1>
      </div>

      {/* Results */}
      <AuditResults data={data} streaming={true} />

      {/* CTA */}
      <div style={{
        marginTop: '48px', padding: '40px',
        background: 'linear-gradient(135deg, #FFF8F0, #FFF2E6)',
        borderRadius: '16px', border: '1px solid rgba(255,107,0,0.15)',
        textAlign: 'center', maxWidth: '600px', margin: '48px auto 0',
      }}>
        <p style={{
          fontFamily: font, fontSize: '24px', fontWeight: 700,
          color: '#1a1a2e', margin: '0 0 8px',
        }}>
          Chcete tyto problémy vyřešit?
        </p>
        <p style={{
          fontFamily: font, fontSize: '15px', color: '#888',
          margin: '0 0 24px', lineHeight: 1.6,
        }}>
          Objednejte si web, který skóruje 9+/10 ve všech kategoriích.
        </p>
        <a
          href="/coming-soon#cenik"
          style={{
            display: 'inline-block',
            fontFamily: font, fontSize: '16px', fontWeight: 600,
            color: '#FFFFFF', background: ORANGE,
            borderRadius: '10px', padding: '14px 32px',
            textDecoration: 'none',
            boxShadow: '0 4px 12px rgba(255,107,0,0.2)',
          }}
        >
          Získat návrh zdarma →
        </a>
      </div>

      {/* Responsive grid */}
      <style>{`
        @media (max-width: 768px) {
          .wd-audit-categories-grid {
            flex-direction: column !important;
          }
        }
      `}</style>
    </div>
  );
}
