'use client';

import { motion } from 'framer-motion';
import type { AuditCategoryData } from './demoData';
import { useLanguage } from '../../i18n/LanguageContext';

const ease = [0.22, 1, 0.36, 1] as const;
const mono = "'JetBrains Mono', monospace";
const font = "'Inter', sans-serif";

function scoreColor(score: number): string {
  if (score <= 4) return '#EF4444';
  if (score <= 7) return '#F59E0B';
  return '#22C55E';
}

interface Props {
  categories: AuditCategoryData[];
  animate: boolean;
}

export default function AuditCategoryGrid({ categories, animate }: Props) {
  const { t } = useLanguage();
  const needAttention = categories.filter(c => c.score <= 5).length;

  return (
    <div style={{ marginBottom: '32px' }}>
      {/* Grid of category cells */}
      <div style={{
        display: 'flex', justifyContent: 'center', gap: '8px',
        flexWrap: 'wrap',
      }}>
        {categories.map((cat, i) => {
          const color = scoreColor(cat.score);
          return (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 16, scale: 0.9 }}
              animate={animate ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.8 + i * 0.08, ease }}
              style={{
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                width: '72px', height: '72px',
                borderRadius: '12px',
                background: '#fff',
                border: `1px solid ${cat.score <= 5 ? color + '40' : '#eaeaea'}`,
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
              }}
            >
              <span style={{ fontSize: '20px', lineHeight: 1 }}>{cat.icon}</span>
              <span style={{
                fontFamily: mono, fontSize: '16px', fontWeight: 700,
                color, lineHeight: 1, marginTop: '4px',
              }}>
                {cat.score}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Attention message */}
      {needAttention > 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={animate ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 1.5, ease }}
          style={{
            fontFamily: font, fontSize: '14px', fontWeight: 500,
            color: '#888', textAlign: 'center', marginTop: '12px',
          }}
        >
          &ldquo;{t.audit.attentionNeeded.replace('{count}', String(needAttention))}&rdquo;
        </motion.p>
      )}
    </div>
  );
}
