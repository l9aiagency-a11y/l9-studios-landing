'use client';

import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    desc: 'Pro faceless kanály a začátečníky',
    videoCount: '10 videí/měsíc',
    price: '1 290',
    yearlyTotal: '12 390',
    featured: false,
    badge: null as string | null,
    decoy: true,
    cta: 'Začít s Starter',
    features: [
      { text: '10 videí měsíčně', ok: true },
      { text: '5 generických avatarů', ok: true },
      { text: '50+ stock hlasů', ok: true },
      { text: 'Automatický střih + titulky', ok: true },
      { text: '1080p export', ok: true },
      { text: '1 sociální účet', ok: true },
      { text: 'Klonování tváře', ok: false },
      { text: 'Klonování hlasu', ok: false },
      { text: 'Auto-scheduling', ok: false },
    ],
  },
  {
    name: 'Pro',
    desc: 'Pro osobní brand s vlastním klonem',
    videoCount: '30 videí/měsíc',
    price: '3 490',
    yearlyTotal: '33 500',
    featured: true,
    badge: 'Nejoblíbenější' as string | null,
    decoy: false,
    cta: 'Začít s Pro →',
    features: [
      { text: '30 videí měsíčně', ok: true },
      { text: 'Vše ze Starter +', ok: true },
      { text: '1× klon vaší tváře (Digital Twin)', ok: true },
      { text: '1× klon vašeho hlasu', ok: true },
      { text: 'Kompletní prémiové hlasy', ok: true },
      { text: '1080p + 4K export', ok: true },
      { text: '3 sociální účty', ok: true },
      { text: 'Auto-scheduling', ok: true },
      { text: 'Prioritní rendering', ok: true },
    ],
  },
  {
    name: 'Agency',
    desc: 'Pro agentury a e-shopy',
    videoCount: '90 videí/měsíc',
    price: '7 990',
    yearlyTotal: '76 700',
    featured: false,
    badge: 'Pro agentury' as string | null,
    decoy: false,
    cta: 'Kontaktovat sales',
    features: [
      { text: '90 videí měsíčně', ok: true },
      { text: 'Vše z Pro +', ok: true },
      { text: '5× klonů tváří + hlasů', ok: true },
      { text: '4K export', ok: true },
      { text: '15 sociálních účtů', ok: true },
      { text: 'Týmová spolupráce (3+ uživatelé)', ok: true },
      { text: 'API webhooky', ok: true },
      { text: 'White-label', ok: true },
      { text: 'Dedikovaný Slack kanál', ok: true },
    ],
  },
];

export default function CCPricing() {
  return (
    <section style={{ padding: '80px 24px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase', color: '#71717A', textAlign: 'center', marginBottom: '16px' }}
        >
          Ceník
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 'clamp(26px, 4vw, 38px)', color: '#FAFAFA', textAlign: 'center', marginBottom: '12px', letterSpacing: '-1px' }}
        >
          Prémiová kvalita za zlomek ceny agentury.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          style={{ fontFamily: "'Outfit', sans-serif", fontSize: '16px', color: '#71717A', textAlign: 'center', marginBottom: '36px' }}
        >
          Bez skrytých poplatků. Bez propadajících kreditů. Platíte za hotová videa.
        </motion.p>

        {/* Price anchoring */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.18 }}
          style={{
            textAlign: 'center', marginBottom: '48px',
            padding: '16px 28px',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '12px',
            maxWidth: '680px',
            margin: '0 auto 48px',
          }}
        >
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(13px, 1.8vw, 15px)', color: '#71717A', lineHeight: 1.6, margin: 0 }}>
            💡 Běžná produkce videa s agenturou stojí{' '}
            <strong style={{ color: '#A1A1AA' }}>5 000–15 000 Kč</strong> za kus.{' '}
            Zde máte{' '}
            <strong style={{ color: '#00E87B' }}>profi video každý den</strong>{' '}
            za zlomek té ceny.
          </p>
        </motion.div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', alignItems: 'start' }}>
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              style={{
                background: plan.featured ? 'linear-gradient(180deg, #111113 0%, rgba(0,232,123,0.03) 100%)' : '#18181B',
                border: `1px solid ${plan.featured ? '#00E87B' : 'rgba(255,255,255,0.06)'}`,
                borderRadius: '20px',
                padding: '32px',
                display: 'flex', flexDirection: 'column' as const,
                transform: plan.featured ? 'scale(1.02)' : 'scale(1)',
                boxShadow: plan.featured ? '0 8px 32px rgba(0,232,123,0.1)' : 'none',
                position: 'relative' as const,
                opacity: plan.decoy ? 0.7 : 1,
              }}
            >
              {plan.badge && (
                <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', padding: '4px 14px', background: plan.featured ? '#00E87B' : 'rgba(255,255,255,0.08)', borderRadius: '100px', fontFamily: "'Outfit', sans-serif", fontSize: '11px', fontWeight: 700, color: plan.featured ? '#09090B' : '#A1A1AA', whiteSpace: 'nowrap', border: plan.featured ? 'none' : '1px solid rgba(255,255,255,0.1)' }}>
                  {plan.badge}
                </div>
              )}

              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: '20px', color: '#FAFAFA', marginBottom: '4px' }}>{plan.name}</h3>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '13px', color: '#71717A', marginBottom: '4px' }}>{plan.desc}</p>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', fontWeight: 600, color: '#00E87B', marginBottom: '24px' }}>{plan.videoCount}</p>

              {/* Price */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '44px', color: '#FAFAFA', letterSpacing: '-2px', lineHeight: 1 }}>
                    {plan.price}
                  </span>
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: '15px', color: '#71717A' }}>&nbsp;Kč/měsíc</span>
                </div>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: '#52525B', marginTop: '8px', margin: '8px 0 0 0' }}>
                  (nebo {plan.yearlyTotal} Kč/rok — ušetříte 20%)
                </p>
              </div>

              {/* Features */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px', flex: 1 }}>
                {plan.features.map((f, fi) => (
                  <div key={fi} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {f.ok
                      ? <Check size={15} color="#00E87B" strokeWidth={2.5} style={{ flexShrink: 0 }} />
                      : <X size={15} color="#52525B" strokeWidth={2.5} style={{ flexShrink: 0 }} />
                    }
                    <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: '13px', color: f.ok ? '#A1A1AA' : '#52525B' }}>{f.text}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button
                style={{
                  width: '100%', padding: '14px', borderRadius: '12px',
                  fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '14px',
                  cursor: 'pointer', transition: 'all 0.25s ease',
                  background: plan.featured ? '#00E87B' : 'transparent',
                  color: plan.featured ? '#09090B' : '#A1A1AA',
                  border: plan.featured ? 'none' : '1px solid rgba(255,255,255,0.1)',
                  boxShadow: plan.featured ? '0 4px 20px rgba(0,232,123,0.25)' : 'none',
                }}
                onMouseEnter={e => {
                  if (plan.featured) { e.currentTarget.style.boxShadow = '0 6px 30px rgba(0,232,123,0.4)'; e.currentTarget.style.transform = 'translateY(-1px)'; }
                  else { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = '#FAFAFA'; }
                }}
                onMouseLeave={e => {
                  if (plan.featured) { e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,232,123,0.25)'; e.currentTarget.style.transform = 'translateY(0)'; }
                  else { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#A1A1AA'; }
                }}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Trust */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          style={{ textAlign: 'center', marginTop: '32px' }}
        >
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '12px', color: '#52525B', marginBottom: '8px' }}>
            Vyčerpali jste limit? Dokupte balíček: 350 Kč za 10 dalších videí.
          </p>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '12px', color: '#52525B' }}>
            Bez skrytých poplatků&nbsp;&nbsp;•&nbsp;&nbsp;Zrušení kdykoliv&nbsp;&nbsp;•&nbsp;&nbsp;Bez kreditní karty na start
          </p>
        </motion.div>
      </div>
    </section>
  );
}
