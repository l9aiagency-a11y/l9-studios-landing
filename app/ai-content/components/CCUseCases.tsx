'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, User, MapPin } from 'lucide-react';

const cards = [
  {
    id: 'eshop',
    icon: ShoppingCart,
    title: 'E-shopy',
    subtitle: 'Produktová videa z fotek. Automaticky.',
  },
  {
    id: 'brand',
    icon: User,
    title: 'Osobní značky',
    subtitle: 'Budujte autoritu bez natáčení.',
  },
  {
    id: 'local',
    icon: MapPin,
    title: 'Lokální firmy',
    subtitle: 'Ukažte se zákazníkům ve vašem okolí.',
  },
];

const tabs = [
  {
    id: 'eshop',
    label: '🛒 E-shopy',
    h3: 'Produktová videa ve velkém. Bez studia.',
    copy: 'Představte každý produkt z katalogu pomocí profesionálního AI avatara. Žádný herec, žádná kamera, žádné studio. Stovky videí za cenu jednoho natáčecího dne.',
    metrics: [
      { value: '200+', label: 'produktových videí/měsíc' },
      { value: '85%', label: 'úspora nákladů vs. agentura' },
    ],
    visual: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: '200px' }}>
        <div style={{ width: '100px', aspectRatio: '9/14', background: 'linear-gradient(145deg, #0a1a10, #091510)', borderRadius: '12px', border: '1px solid rgba(0,232,123,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <div style={{ fontSize: '32px' }}>🛍️</div>
          <div style={{ position: 'absolute', bottom: '6px', left: '50%', transform: 'translateX(-50%)', padding: '2px 8px', background: 'rgba(0,232,123,0.15)', borderRadius: '100px', border: '1px solid rgba(0,232,123,0.3)', fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', color: '#00E87B', whiteSpace: 'nowrap' }}>AI Generated</div>
        </div>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#71717A', letterSpacing: '1px' }}>PRODUCT VIDEO</div>
      </div>
    ),
  },
  {
    id: 'brand',
    label: '🎙️ Osobní brand',
    h3: 'Vaše tvář, váš hlas. Nula minut za kamerou.',
    copy: 'Naklonujte sebe sama. Vaše digitální já tvoří obsah na Instagram a LinkedIn, zatímco vy žijete. Konzistentní přítomnost online bez jediné minuty natáčení.',
    metrics: [
      { value: '30', label: 'videí/měsíc na autopilota' },
      { value: '10 min', label: 'denně místo 4 hodin' },
    ],
    visual: (
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: '200px' }}>
        {['REAL', 'AI CLONE'].map((label, i) => (
          <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '70px', height: '90px', borderRadius: '10px', background: i === 0 ? 'rgba(255,255,255,0.04)' : 'linear-gradient(145deg, #0a1a10, #091510)', border: `1px solid ${i === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(0,232,123,0.2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px' }}>
              👤
            </div>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', color: i === 0 ? '#71717A' : '#00E87B', letterSpacing: '1px' }}>{label}</span>
          </div>
        ))}
        <div style={{ position: 'absolute', padding: '4px 10px', background: '#18181B', border: '1px solid rgba(0,232,123,0.25)', borderRadius: '8px', fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', color: '#00E87B' }}>100% Match</div>
      </div>
    ),
  },
  {
    id: 'faceless',
    label: '🕶️ Faceless',
    h3: 'Kanál, který roste, i když spíte.',
    copy: 'Od virálního scénáře přes prémiové B-roll záběry až po finální dynamický střih. Budujte digitální aktiva, ne vyhoření. Plná automatizace od A do Z.',
    metrics: [
      { value: 'Denně', label: 'publikování na autopilota' },
      { value: '0 Kč', label: 'za střihače' },
    ],
    visual: (
      <div style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.04)', minHeight: '180px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#71717A', letterSpacing: '1px', marginBottom: '4px' }}>SCHEDULE</div>
        {['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'].map((day, i) => (
          <div key={day} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: '#52525B', width: '18px' }}>{day}</span>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: i < 5 ? '#00E87B' : 'rgba(255,255,255,0.06)', flexShrink: 0, boxShadow: i < 5 ? '0 0 8px rgba(0,232,123,0.4)' : 'none' }} />
            <div style={{ flex: 1, height: '6px', background: i < 5 ? 'rgba(0,232,123,0.1)' : 'rgba(255,255,255,0.03)', borderRadius: '3px' }} />
          </div>
        ))}
      </div>
    ),
  },
];

export default function CCUseCases() {
  const [active, setActive] = useState(0);

  return (
    <section style={{ padding: '80px 24px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase', color: '#71717A', textAlign: 'center', marginBottom: '16px' }}
        >
          Jedno studio, tři světy
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 'clamp(28px, 4vw, 40px)', color: '#FAFAFA', textAlign: 'center', marginBottom: '40px', letterSpacing: '-0.5px', maxWidth: '700px', margin: '0 auto 48px' }}
        >
          Ať už prodáváte produkty, budujete brand, nebo rostete bez kamery.
        </motion.h2>

        {/* Use Case Cards — always visible */}
        <div
          className="cc-use-cases-cards"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '40px' }}
        >
          {cards.map((card, i) => {
            const Icon = card.icon;
            const isActive = active === i;
            return (
              <motion.button
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08 }}
                onClick={() => setActive(i)}
                style={{
                  background: '#18181B',
                  border: isActive ? '1px solid rgba(0,232,123,0.4)' : '1px solid rgba(255,255,255,0.06)',
                  borderRadius: '16px',
                  padding: '28px 24px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  transition: 'all 0.3s ease',
                  boxShadow: isActive ? '0 0 24px rgba(0,232,123,0.12), inset 0 1px 0 rgba(0,232,123,0.08)' : 'none',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.border = '1px solid rgba(0,232,123,0.25)';
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 20px rgba(0,232,123,0.08)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.border = '1px solid rgba(255,255,255,0.06)';
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none';
                  }
                }}
              >
                {/* Icon */}
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: isActive ? 'rgba(0,232,123,0.12)' : 'rgba(0,232,123,0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.3s ease',
                }}>
                  <Icon size={22} color="#00E87B" strokeWidth={2} />
                </div>

                {/* Title */}
                <h3 style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 700,
                  fontSize: '18px',
                  color: '#FAFAFA',
                  margin: 0,
                  letterSpacing: '-0.3px',
                }}>
                  {card.title}
                </h3>

                {/* Subtitle */}
                <p style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: '14px',
                  lineHeight: 1.6,
                  color: '#A1A1AA',
                  margin: 0,
                }}>
                  {card.subtitle}
                </p>

                {/* Active indicator bar */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: isActive ? '40px' : '0px',
                  height: '3px',
                  borderRadius: '3px 3px 0 0',
                  background: '#00E87B',
                  transition: 'width 0.3s ease',
                }} />
              </motion.button>
            );
          })}
        </div>

        {/* Detailed Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="cc-use-cases-grid"
            style={{
              background: '#18181B', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: 'clamp(24px, 4vw, 48px)',
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center',
            }}
          >
            {/* Text */}
            <div>
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 'clamp(20px, 2.5vw, 26px)', color: '#FAFAFA', marginBottom: '16px', letterSpacing: '-0.5px' }}>
                {tabs[active].h3}
              </h3>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '15px', lineHeight: 1.7, color: '#A1A1AA', marginBottom: '28px' }}>
                {tabs[active].copy}
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {tabs[active].metrics.map((m, i) => (
                  <div key={i} style={{ padding: '14px 20px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', minWidth: '120px' }}>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: '22px', color: '#00E87B', marginBottom: '4px' }}>{m.value}</div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '12px', color: '#71717A', lineHeight: 1.4 }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual */}
            <div style={{ position: 'relative', minHeight: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {tabs[active].visual}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .cc-use-cases-cards { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .cc-use-cases-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
      `}</style>
    </section>
  );
}
