'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { GlassButton } from '@/components/ui/glass-button';
import { useLanguage } from '@/lib/i18n';

export default function Hero() {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number; pulse: number; pulseSpeed: number }[] = [];
    for (let i = 0; i < 70; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        size: Math.random() * 1.6 + 0.3,
        opacity: Math.random() * 0.28 + 0.05,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.016 + 0.004,
      });
    }

    let raf: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += p.pulseSpeed;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        const po = p.opacity * (0.6 + 0.4 * Math.sin(p.pulse));
        const ps = p.size * (0.85 + 0.15 * Math.sin(p.pulse * 1.3));
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, ps * 5);
        grad.addColorStop(0, `rgba(0,119,255,${po})`);
        grad.addColorStop(1, 'rgba(0,119,255,0)');
        ctx.beginPath();
        ctx.arc(p.x, p.y, ps * 5, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, ps, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,230,255,${po * 1.4})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        backgroundColor: '#050505',
      }}
    >
      {/* Particles */}
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }} />

      {/* Aurora background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        {/* Glow orbs */}
        <div
          style={{
            position: 'absolute',
            top: '20%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '800px',
            height: '800px',
            background: 'radial-gradient(circle, rgba(0,119,255,0.08) 0%, transparent 70%)',
            animation: 'aurora1 18s ease-in-out infinite',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '10%',
            right: '-100px',
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(77,166,255,0.05) 0%, transparent 70%)',
            animation: 'aurora2 22s ease-in-out infinite',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '0%',
            left: '-100px',
            width: '500px',
            height: '500px',
            background: 'radial-gradient(circle, rgba(0,119,255,0.04) 0%, transparent 70%)',
            animation: 'aurora3 15s ease-in-out infinite',
          }}
        />

        {/* Grid overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <style>{`
        @keyframes aurora1 {
          0%, 100% { transform: translateX(-50%) scale(1); opacity: 0.7; }
          33% { transform: translateX(-50%) translate(60px, -40px) scale(1.1); opacity: 1; }
          66% { transform: translateX(-50%) translate(-30px, 30px) scale(0.95); opacity: 0.8; }
        }
        @keyframes aurora2 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.5; }
          50% { transform: translate(-80px, 60px) scale(1.15); opacity: 0.8; }
        }
        @keyframes aurora3 {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: translate(50px, -40px) scale(1.1); opacity: 0.7; }
        }
      `}</style>

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          maxWidth: '760px',
          padding: '0 24px',
          paddingTop: '80px',
          paddingBottom: '120px',
        }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          style={{ marginBottom: '28px', display: 'inline-block' }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: "'Inter', sans-serif",
              fontSize: '11px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: '#4DA6FF',
              backgroundColor: 'rgba(0,119,255,0.1)',
              border: '1px solid rgba(0,119,255,0.25)',
              padding: '8px 16px',
              borderRadius: '100px',
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: '#0077FF',
                animation: 'pulse-badge 2s ease-in-out infinite',
              }}
            />
            {t('hero.badge')}
          </span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 700,
            fontSize: 'clamp(42px, 7vw, 80px)',
            lineHeight: 1.1,
            letterSpacing: '-2px',
            marginBottom: '20px',
            color: '#FFFFFF',
          }}
        >
          <span style={{ display: 'block' }}>{t('hero.heading1')}</span>
          <span style={{ display: 'block' }}>{t('hero.heading2')}</span>
          <span style={{ display: 'block', marginTop: '0.25em', background: 'linear-gradient(135deg, #0077FF 0%, #4DA6FF 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            {t('hero.headingGradient')}{t('hero.headingEnd')}
          </span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.38, ease: 'easeOut' }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(15px, 1.8vw, 18px)',
            color: '#A0A0A0',
            lineHeight: 1.65,
            maxWidth: '560px',
            margin: '0 auto 36px',
          }}
        >
          {t('hero.sub')}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55, ease: 'easeOut' }}
          className="hero-ctas" style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '48px' }}
        >
          <a href="#how-it-works" style={{ textDecoration: 'none' }}>
            <GlassButton size="lg">{t('hero.cta2')}</GlassButton>
          </a>
        </motion.div>


      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="animate-bounce-subtle"
        style={{
          position: 'absolute',
          bottom: '32px',
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '10px', letterSpacing: '2px', color: '#6B6B6B', textTransform: 'uppercase' }}>{t('hero.scroll')}</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 3v10M4 9l4 4 4-4" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>

      <style>{`
        @keyframes pulse-badge {
          0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(0,119,255,0.4); }
          50% { opacity: 0.7; box-shadow: 0 0 0 4px rgba(0,119,255,0); }
        }
      `}</style>
    </section>
  );
}
