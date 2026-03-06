'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { AuditData } from './demoData';
import AuditCategory from './AuditCategory';
import AuditScoreComparison from './AuditScoreComparison';

const ease = [0.22, 1, 0.36, 1] as const;

interface Props {
  data: AuditData;
  streaming: boolean;
}

export default function AuditResults({ data, streaming }: Props) {
  const [showScore, setShowScore] = useState(false);
  const [openCategoryKey, setOpenCategoryKey] = useState<string | null>(null);

  // Show score ring early
  useEffect(() => {
    if (!streaming) { setShowScore(false); setOpenCategoryKey(null); return; }
    const timer = setTimeout(() => setShowScore(true), 300);
    return () => clearTimeout(timer);
  }, [streaming]);

  // Auto-open worst category after all categories finish staggering
  useEffect(() => {
    if (!streaming) return;
    const timer = setTimeout(() => {
      const worst = data.categories.reduce((min, cat) =>
        cat.score < min.score ? cat : min, data.categories[0]);
      setOpenCategoryKey(worst.key);
    }, 1700);
    return () => clearTimeout(timer);
  }, [streaming, data.categories]);

  const handleToggle = (key: string) => {
    setOpenCategoryKey(prev => prev === key ? null : key);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease }}
    >
      {/* Overall score + spider chart */}
      <AuditScoreComparison
        userScore={data.overall}
        animate={showScore}
        categories={data.categories}
        summary={data.summary}
      />

      {/* Categories — two independent columns */}
      <div
        className="wd-audit-categories-grid"
        style={{
          display: 'flex', gap: '16px',
        }}
      >
        {[0, 1].map((col) => (
          <div key={col} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {data.categories
              .filter((_, i) => i % 2 === col)
              .map((cat) => {
                const origIndex = data.categories.indexOf(cat);
                return (
                  <AuditCategory
                    key={cat.key}
                    category={cat}
                    index={origIndex}
                    animate={streaming}
                    isOpen={openCategoryKey === cat.key}
                    onToggle={() => handleToggle(cat.key)}
                  />
                );
              })}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
