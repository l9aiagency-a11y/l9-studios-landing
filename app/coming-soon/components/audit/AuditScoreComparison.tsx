'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import AuditScoreRing from './AuditScoreRing';
import type { AuditCategoryData } from './demoData';
import { useLanguage } from '../../i18n/LanguageContext';

const ease = [0.22, 1, 0.36, 1] as const;
const font = "'Inter', sans-serif";
const mono = "'JetBrains Mono', monospace";

/* ── Radar / Spider chart ── */

const RADAR_SIZE = 280;
const CENTER = RADAR_SIZE / 2;
const LEVELS = 5; // concentric rings (2, 4, 6, 8, 10)
const MAX_RADIUS = 110;

function scoreColor(score: number): string {
  if (score <= 4) return '#EF4444';
  if (score <= 7) return '#F59E0B';
  return '#22C55E';
}

function polarToCartesian(angle: number, radius: number): [number, number] {
  // Start from top (-90°)
  const rad = ((angle - 90) * Math.PI) / 180;
  return [CENTER + radius * Math.cos(rad), CENTER + radius * Math.sin(rad)];
}

function RadarChart({
  categories,
  animate,
}: {
  categories: AuditCategoryData[];
  animate: boolean;
}) {
  const n = categories.length;
  const angleStep = 360 / n;

  // Grid lines (concentric heptagons)
  const gridPaths = Array.from({ length: LEVELS }, (_, lvl) => {
    const r = ((lvl + 1) / LEVELS) * MAX_RADIUS;
    const points = Array.from({ length: n }, (__, i) =>
      polarToCartesian(i * angleStep, r),
    );
    return points.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(' ') + 'Z';
  });

  // Axis lines
  const axes = Array.from({ length: n }, (_, i) => {
    const [x, y] = polarToCartesian(i * angleStep, MAX_RADIUS);
    return { x1: CENTER, y1: CENTER, x2: x, y2: y };
  });

  // Data polygon
  const dataPoints = categories.map((cat, i) => {
    const r = (cat.score / 10) * MAX_RADIUS;
    return polarToCartesian(i * angleStep, r);
  });
  const dataPath =
    dataPoints.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(' ') + 'Z';

  // Labels positioned outside the chart
  const labels = categories.map((cat, i) => {
    const [x, y] = polarToCartesian(i * angleStep, MAX_RADIUS + 28);
    return { x, y, label: cat.icon, score: cat.score };
  });

  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <svg
        width={RADAR_SIZE}
        height={RADAR_SIZE}
        viewBox={`0 0 ${RADAR_SIZE} ${RADAR_SIZE}`}
        style={{ overflow: 'visible' }}
      >
        {/* Grid */}
        {gridPaths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="#e5e5e5"
            strokeWidth={i === LEVELS - 1 ? 1.5 : 0.7}
            opacity={i === LEVELS - 1 ? 0.6 : 0.4}
          />
        ))}

        {/* Axes */}
        {axes.map((a, i) => (
          <line key={i} {...a} stroke="#e0e0e0" strokeWidth={0.7} opacity={0.5} />
        ))}

        {/* Data polygon */}
        <motion.path
          d={dataPath}
          fill="rgba(255,107,0,0.10)"
          stroke="#FF6B00"
          strokeWidth={2}
          strokeLinejoin="round"
          initial={{ opacity: 0, scale: 0.3 }}
          animate={animate ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5, ease }}
          style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}
        />

        {/* Data points */}
        {dataPoints.map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r={4}
            fill={scoreColor(categories[i].score)}
            stroke="#fff"
            strokeWidth={2}
            initial={{ opacity: 0, scale: 0 }}
            animate={animate ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.3, delay: 0.8 + i * 0.08, ease }}
          />
        ))}

        {/* Labels (emoji + score) */}
        {labels.map((l, i) => (
          <motion.g
            key={i}
            initial={{ opacity: 0 }}
            animate={animate ? { opacity: 1 } : {}}
            transition={{ duration: 0.3, delay: 0.6 + i * 0.06 }}
          >
            <text
              x={l.x}
              y={l.y - 6}
              textAnchor="middle"
              dominantBaseline="middle"
              style={{ fontSize: '16px' }}
            >
              {l.label}
            </text>
            <text
              x={l.x}
              y={l.y + 12}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={scoreColor(l.score)}
              style={{
                fontFamily: mono,
                fontSize: '11px',
                fontWeight: 700,
              }}
            >
              {l.score}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

/* ── Main component ── */

interface Props {
  userScore: number;
  animate: boolean;
  categories: AuditCategoryData[];
  summary?: string;
}

export default function AuditScoreComparison({ userScore, animate, categories, summary }: Props) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const shouldAnimate = animate && inView;
  const [ctaHovered, setCtaHovered] = useState(false);

  return (
    <div ref={ref} style={{ marginBottom: '32px' }}>
      <div
        className="wd-audit-comparison"
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: '48px',
          maxWidth: '900px',
          margin: '0 auto',
        }}
      >
        {/* Left side: score ring + summary + CTA */}
        <div
          className="wd-audit-comparison-left"
          style={{
            flex: '0 0 40%',
            textAlign: 'left',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
          }}
        >
          <AuditScoreRing
            score={userScore}
            summary={summary}
            animate={shouldAnimate}
            size={170}
            showSummary={!!summary}
            showParticles={true}
          />

          {/* CTA link */}
          <motion.a
            href="#kontakt"
            initial={{ opacity: 0 }}
            animate={shouldAnimate ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 1.8, ease }}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' });
            }}
            onMouseEnter={() => setCtaHovered(true)}
            onMouseLeave={() => setCtaHovered(false)}
            style={{
              display: 'inline-block',
              fontFamily: font, fontSize: '14px', fontWeight: 600,
              color: '#FF6B00',
              textDecoration: 'none',
              margin: '12px 0 0',
              transition: 'transform 0.25s ease',
              transform: ctaHovered ? 'translateX(4px)' : 'translateX(0)',
              cursor: 'pointer',
            }}
          >
            {t.audit.comparisonCta}
          </motion.a>

          {/* Divider */}
          <motion.div
            initial={{ width: 0 }}
            animate={shouldAnimate ? { width: '100px' } : {}}
            transition={{ duration: 0.6, delay: 2.0, ease }}
            style={{
              height: '1px', margin: '16px 0 0',
              background: 'linear-gradient(90deg, transparent, rgba(255,107,0,0.3), transparent)',
            }}
          />
        </div>

        {/* Right side: radar chart */}
        {categories.length > 0 && (
          <div className="wd-audit-comparison-right" style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
            <RadarChart categories={categories} animate={shouldAnimate} />
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .wd-audit-comparison {
            flex-direction: column !important;
            gap: 32px !important;
          }
          .wd-audit-comparison-left {
            flex: 1 !important;
            width: 100% !important;
            text-align: center !important;
            align-items: center !important;
          }
          .wd-audit-comparison-right {
            width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
}
