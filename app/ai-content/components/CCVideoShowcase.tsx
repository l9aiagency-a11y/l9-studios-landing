'use client';

import { motion } from 'framer-motion';

export default function CCVideoShowcase() {
  return (
    <section style={{ padding: '0 24px 96px', position: 'relative' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase', color: '#71717A', textAlign: 'center', marginBottom: '16px' }}
        >
          Podívejte se sami
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 'clamp(24px, 3.5vw, 36px)', color: '#FAFAFA', textAlign: 'center', marginBottom: '48px', letterSpacing: '-0.8px' }}
        >
          Od tématu k videu za 10 minut. Živě.
        </motion.h2>

        {/* Main layout: video left, bullets right */}
        <div className="cc-video-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center' }}>

          {/* Video embed */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative' }}
          >
            {/* Glow behind video */}
            <div style={{
              position: 'absolute', inset: '-20px',
              background: 'radial-gradient(ellipse, rgba(0,232,123,0.08) 0%, transparent 70%)',
              filter: 'blur(30px)',
              pointerEvents: 'none',
              borderRadius: '24px',
            }} />

            {/* Video wrapper — replace src with your YouTube embed or video file */}
            <div style={{
              position: 'relative',
              width: '100%',
              paddingBottom: '56.25%', /* 16:9 */
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 32px 80px rgba(0,0,0,0.5)',
              background: '#0f0f11',
            }}>
              {/*
                Sem vložte YouTube iframe nebo <video> element:

                YouTube:
                <iframe
                  src="https://www.youtube.com/embed/YOUR_VIDEO_ID?autoplay=0&rel=0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
                />

                Vlastní video:
                <video
                  src="/demo-video.mp4"
                  controls
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                />
              */}

              {/* Placeholder — nahraďte iframe/video výše */}
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px',
                background: 'linear-gradient(135deg, #111113, #0a1510)',
              }}>
                <div style={{
                  width: '72px', height: '72px', borderRadius: '50%',
                  background: 'rgba(0,232,123,0.1)', border: '1.5px solid rgba(0,232,123,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 0 40px rgba(0,232,123,0.15)',
                }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="#00E87B"><path d="M8 5v14l11-7z"/></svg>
                </div>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#52525B', letterSpacing: '1px' }}>
                  VLOŽTE VIDEO
                </span>
              </div>
            </div>
          </motion.div>

          {/* Explanatory bullets */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              {[
                {
                  icon: '01',
                  title: 'Zadáte jedno téma',
                  desc: 'Napíšete téma nebo nadpis videa. AI okamžitě vygeneruje 3 varianty scénáře přizpůsobené vašemu brandu.',
                },
                {
                  icon: '02',
                  title: 'AI vše sestaví za vás',
                  desc: 'Scénář, namluvení vaším klonem, vizuál přes HeyGen, titulky přes Whisper a dynamický střih — automaticky.',
                },
                {
                  icon: '03',
                  title: 'Schválíte a publikujete',
                  desc: 'Vidíte hotové video, schválíte ho jedním klikem. Automaticky se publikuje na Instagram, TikTok nebo YouTube.',
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.1 }}
                  style={{ display: 'flex', gap: '18px', alignItems: 'flex-start' }}
                >
                  <div style={{
                    flexShrink: 0,
                    width: '36px', height: '36px', borderRadius: '10px',
                    background: 'rgba(0,232,123,0.08)', border: '1px solid rgba(0,232,123,0.18)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', fontWeight: 700, color: '#00E87B',
                  }}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: '16px', color: '#FAFAFA', marginBottom: '6px' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: '14px', color: '#71717A', lineHeight: 1.65, margin: 0 }}>
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA under bullets */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              style={{ marginTop: '36px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00E87B', boxShadow: '0 0 8px rgba(0,232,123,0.5)' }} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#00E87B', letterSpacing: '0.5px' }}>⚡ průměrně 8–12 minut</span>
              </div>
              <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: '13px', color: '#52525B' }}>od tématu po hotové video</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .cc-video-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
