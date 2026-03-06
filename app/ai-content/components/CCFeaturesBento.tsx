'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

function TechBadge({ name }: { name: string }) {
  return (
    <span style={{ padding: '6px 14px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#A1A1AA' }}>
      {name}
    </span>
  );
}

const SUBTITLE_WORDS = ['Kvalitní', 'káva', 'začíná', 'u', 'výběru', 'zrn'];

export default function CCFeaturesBento() {
  const [hoveredElevenLabs, setHoveredElevenLabs] = useState(false);
  const [hoveredWhisper, setHoveredWhisper] = useState(false);
  const [activeWord, setActiveWord] = useState(4); // "výběru" highlighted by default

  // Typing effect for Whisper card on hover
  const handleWhisperHover = (entering: boolean) => {
    setHoveredWhisper(entering);
    if (entering) {
      let idx = 0;
      const interval = setInterval(() => {
        setActiveWord(idx);
        idx = (idx + 1) % SUBTITLE_WORDS.length;
      }, 500);
      // Store interval on window temporarily
      (window as any).__whisperInterval = interval;
    } else {
      clearInterval((window as any).__whisperInterval);
      setActiveWord(4);
    }
  };

  const waveHeights = [20, 35, 15, 45, 25, 40, 18, 32, 28, 42, 16, 38];

  return (
    <section style={{ padding: '96px 24px', background: 'rgba(255,255,255,0.01)' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase', color: '#71717A', textAlign: 'center', marginBottom: '16px' }}
        >
          Pod kapotou
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 'clamp(26px, 4vw, 38px)', color: '#FAFAFA', textAlign: 'center', marginBottom: '48px', letterSpacing: '-1px' }}
        >
          Čtyři špičkové technologie. Jeden plynulý workflow.
        </motion.h2>

        {/* Bento grid */}
        <div className="cc-bento-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>

          {/* Box 1 — HeyGen (full width) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            whileHover={{ y: -3, transition: { duration: 0.25 } }}
            className="cc-bento-box1"
            style={{
              gridColumn: '1 / -1',
              background: 'linear-gradient(135deg, #111113 0%, #0a1510 100%)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '20px',
              padding: '40px 48px',
              minHeight: '200px',
              position: 'relative',
              overflow: 'hidden',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '32px',
              alignItems: 'center',
              cursor: 'default',
              transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(0,232,123,0.2)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 0 40px rgba(0,232,123,0.06)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; }}
          >
            {/* Animated glow */}
            <div style={{ position: 'absolute', top: 0, right: 0, width: '50%', height: '100%', background: 'radial-gradient(circle at 70% 50%, rgba(0,232,123,0.07) 0%, transparent 60%)', pointerEvents: 'none', animation: 'cc-pulse-glow 5s ease-in-out infinite' }} />
            {/* Glassmorphism accent */}
            <div style={{ position: 'absolute', top: '-40px', right: '10%', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(0,232,123,0.04) 0%, transparent 70%)', filter: 'blur(30px)', pointerEvents: 'none' }} />
            <div>
              <TechBadge name="HeyGen" />
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: '24px', color: '#FAFAFA', margin: '16px 0 12px', letterSpacing: '-0.5px' }}>Filmová kvalita vizuálu</h3>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '14px', color: '#A1A1AA', lineHeight: 1.65 }}>
                Fotorealistická digitální dvojčata s přirozenými gesty, mikro-výrazy a dokonalou synchronizací rtů. Žádné robotické avatary — jen vy, v lepší verzi.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['Lip Sync ✓', 'Micro Expressions ✓', 'Natural Gestures ✓'].map((badge, i) => (
                <motion.span
                  key={badge}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  style={{ padding: '8px 14px', background: 'rgba(0,232,123,0.06)', border: '1px solid rgba(0,232,123,0.15)', borderRadius: '8px', fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#00E87B' }}
                >
                  {badge}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Box 2 — ElevenLabs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -3, transition: { duration: 0.25 } }}
            style={{ background: '#18181B', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '28px', overflow: 'hidden', cursor: 'default', transition: 'border-color 0.3s ease, box-shadow 0.3s ease' }}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(0,232,123,0.2)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 0 30px rgba(0,232,123,0.06)'; setHoveredElevenLabs(true); }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; setHoveredElevenLabs(false); }}
          >
            <TechBadge name="ElevenLabs" />
            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '18px', color: '#FAFAFA', margin: '14px 0 8px' }}>Hlas, který cítí</h3>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '13px', color: '#A1A1AA', lineHeight: 1.65, marginBottom: '20px' }}>
              Nejpřirozenější AI hlasy na trhu. Kontrola intonace, dechu a emocí. Nebo si naklonujte vlastní hlas v 30+ jazycích.
            </p>
            {/* Waveform — animates more on hover */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', height: '52px' }}>
              {waveHeights.map((h, i) => (
                <motion.div
                  key={i}
                  animate={hoveredElevenLabs
                    ? { scaleY: [1, 0.3 + Math.random() * 1.5, 1], transition: { duration: 0.4 + i * 0.05, repeat: Infinity, ease: 'easeInOut' } }
                    : { scaleY: [1, 0.35, 1], transition: { duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.12 } }
                  }
                  style={{
                    width: '5px',
                    height: `${h}px`,
                    background: hoveredElevenLabs
                      ? `linear-gradient(180deg, #00FF8A, #00E87B)`
                      : '#00E87B',
                    borderRadius: '3px',
                    originY: 0.5,
                    boxShadow: hoveredElevenLabs ? '0 0 8px rgba(0,232,123,0.5)' : 'none',
                    transition: 'background 0.3s, box-shadow 0.3s',
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Box 3 — Whisper */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            whileHover={{ y: -3, transition: { duration: 0.25 } }}
            style={{ background: '#18181B', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '28px', overflow: 'hidden', cursor: 'default', transition: 'border-color 0.3s ease, box-shadow 0.3s ease' }}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(0,232,123,0.2)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 0 30px rgba(0,232,123,0.06)'; handleWhisperHover(true); }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; handleWhisperHover(false); }}
          >
            <TechBadge name="Whisper" />
            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '18px', color: '#FAFAFA', margin: '14px 0 8px' }}>Titulky na úrovni slov</h3>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '13px', color: '#A1A1AA', lineHeight: 1.65, marginBottom: '20px' }}>
              OpenAI Whisper garantuje přesnost i u odborné terminologie. Dynamické animované titulky, které uzamknou pozornost.
            </p>
            {/* Word-by-word highlight */}
            <div style={{ padding: '12px 14px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.04)', fontFamily: "'Outfit', sans-serif", fontSize: '13px', lineHeight: 1.8, display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
              {SUBTITLE_WORDS.map((word, i) => (
                <motion.span
                  key={i}
                  animate={hoveredWhisper && activeWord === i
                    ? { backgroundColor: '#00E87B', color: '#09090B', scale: 1.05 }
                    : { backgroundColor: 'transparent', color: '#A1A1AA', scale: 1 }
                  }
                  transition={{ duration: 0.2 }}
                  style={{
                    padding: '1px 5px',
                    borderRadius: '4px',
                    fontWeight: hoveredWhisper && activeWord === i ? 600 : 400,
                    display: 'inline-block',
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Box 4 — Creatomate */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -3, transition: { duration: 0.25 } }}
            style={{ background: '#18181B', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '28px', overflow: 'hidden', cursor: 'default', transition: 'border-color 0.3s ease, box-shadow 0.3s ease' }}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(0,232,123,0.2)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 0 30px rgba(0,232,123,0.06)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; }}
          >
            <TechBadge name="Creatomate" />
            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '18px', color: '#FAFAFA', margin: '14px 0 8px' }}>Střih, který drží pozornost</h3>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '13px', color: '#A1A1AA', lineHeight: 1.65, marginBottom: '20px' }}>
              Programatické zoomy, B-roll záběry, zvukové efekty a plynulé přechody. Videa optimalizovaná pro algoritmy.
            </p>
            <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '6px', padding: '10px', border: '1px solid rgba(255,255,255,0.04)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ display: 'flex', gap: '3px', marginBottom: '8px' }}>
                {[2, 1, 2, 1, 1.5].map((flex, i) => (
                  <div key={i} style={{ flex, height: '8px', background: i % 2 === 0 ? 'rgba(0,232,123,0.25)' : 'rgba(255,255,255,0.08)', borderRadius: '3px' }} />
                ))}
              </div>
              <div style={{ height: '2px', background: 'rgba(255,255,255,0.04)', borderRadius: '2px', position: 'relative' }}>
                <div style={{ position: 'absolute', left: '30%', width: '2px', height: '150%', top: '-25%', background: '#00E87B', boxShadow: '0 0 6px rgba(0,232,123,0.6)', animation: 'cc-playhead 3s linear infinite' }} />
              </div>
            </div>
          </motion.div>

          {/* Box 5 — Workflow */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            whileHover={{ y: -3, transition: { duration: 0.25 } }}
            style={{ background: '#18181B', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '28px', overflow: 'hidden', cursor: 'default', transition: 'border-color 0.3s ease, box-shadow 0.3s ease' }}
            onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(0,232,123,0.2)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 0 30px rgba(0,232,123,0.06)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; }}
          >
            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '18px', color: '#FAFAFA', marginBottom: '8px' }}>Vše v jednom workflow</h3>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '13px', color: '#A1A1AA', lineHeight: 1.65, marginBottom: '20px' }}>
              Žádné přepínání mezi 5 nástroji. Žádné API klíče. Jeden dashboard, jeden klik.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
              {['HeyGen', '→', 'ElevenLabs', '→', 'Whisper', '→', 'Creatomate'].map((item, i) => (
                item === '→'
                  ? <span key={i} style={{ color: '#00E87B', fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', animation: 'cc-pulse-dot 1.5s ease-in-out infinite', animationDelay: `${i * 0.3}s` }}>→</span>
                  : <TechBadge key={i} name={item} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes cc-playhead {
          0% { left: 0%; }
          100% { left: 100%; }
        }
        @keyframes cc-pulse-dot {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        @keyframes cc-pulse-glow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @media (max-width: 640px) {
          .cc-bento-grid {
            grid-template-columns: 1fr !important;
          }
          .cc-bento-box1 {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
            padding: 24px 20px !important;
          }
        }
      `}</style>
    </section>
  );
}
