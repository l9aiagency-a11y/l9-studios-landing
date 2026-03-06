'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';

const WORDS = ['CHYTŘEJŠÍ', 'RYCHLEJŠÍ', 'NONSTOP', 'OSOBNÍ', 'LEPŠÍ'];

const NOISE_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [isFinal, setIsFinal] = useState(false);
  const [showBudujeme, setShowBudujeme] = useState(false);
  const [showAsistenty, setShowAsistenty] = useState(false);
  const [showWord, setShowWord] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    let intervalId: ReturnType<typeof setInterval> | null = null;

    timers.push(setTimeout(() => setShowBudujeme(true), 200));
    timers.push(setTimeout(() => setShowAsistenty(true), 350));
    timers.push(setTimeout(() => setShowWord(true), 500));
    timers.push(setTimeout(() => setShowLogo(true), 650));

    timers.push(setTimeout(() => {
      intervalId = setInterval(() => {
        setWordIndex(prev => {
          const next = prev + 1;
          if (next >= WORDS.length) {
            if (intervalId) clearInterval(intervalId);
            return prev;
          }
          return next;
        });
      }, 320);
    }, 1000));

    timers.push(setTimeout(() => setIsFinal(true), 2400));
    timers.push(setTimeout(() => setIsExiting(true), 3000));
    timers.push(setTimeout(() => onComplete(), 3800));

    return () => {
      timers.forEach(clearTimeout);
      if (intervalId) clearInterval(intervalId);
    };
  }, [onComplete]);

  const bigText: React.CSSProperties = {
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 900,
    fontSize: 'clamp(36px, 7vw, 80px)',
    textTransform: 'uppercase',
    color: '#f0f0f5',
    letterSpacing: '-2px',
    lineHeight: 1,
    margin: 0,
  };

  const gradientText: React.CSSProperties = {
    fontFamily: "'Montserrat', sans-serif",
    fontWeight: 900,
    fontSize: 'clamp(28px, 5vw, 56px)',
    textTransform: 'uppercase',
    letterSpacing: '-1px',
    lineHeight: 1,
    background: 'linear-gradient(135deg, #0077FF, #4DA6FF)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    margin: 0,
    display: 'block',
    whiteSpace: 'nowrap',
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
  };

  return (
    <motion.div
      animate={{ clipPath: isExiting ? 'inset(0 0 100% 0)' : 'inset(0 0 0% 0)' }}
      transition={isExiting ? { duration: 0.7, ease: [0.65, 0, 0.35, 1] } : { duration: 0 }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#0a0a0f',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <style>{`
        @keyframes splashOrb1 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.7; }
          33%       { transform: translate(60px, -40px) scale(1.15); opacity: 1; }
          66%       { transform: translate(-30px, 30px) scale(0.9); opacity: 0.6; }
        }
        @keyframes splashOrb2 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.5; }
          50%       { transform: translate(-80px, 50px) scale(1.2); opacity: 0.8; }
        }
        @keyframes splashOrb3 {
          0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.4; }
          50%       { transform: scale(1.1) rotate(10deg); opacity: 0.65; }
        }
        @keyframes splashLinePulse {
          0%, 100% { opacity: 0.6; }
          50%       { opacity: 1; }
        }
        @keyframes splashScan {
          0%   { transform: translateY(-100%); opacity: 0; }
          10%  { opacity: 0.3; }
          90%  { opacity: 0.3; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
      `}</style>

      {/* ── Noise texture ── */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: NOISE_SVG, opacity: 0.03, pointerEvents: 'none' }} />

      {/* ── Grid overlay ── */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
      }} />

      {/* ── Animated background orbs ── */}
      {/* Blue — center-top */}
      <div style={{
        position: 'absolute',
        top: '5%', left: '50%', transform: 'translateX(-50%)',
        width: '900px', height: '900px',
        background: 'radial-gradient(circle, rgba(0,119,255,0.09) 0%, transparent 65%)',
        pointerEvents: 'none',
        animation: 'splashOrb1 14s ease-in-out infinite',
      }} />
      {/* Blue-light — right */}
      <div style={{
        position: 'absolute',
        top: '20%', right: '-100px',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(77,166,255,0.06) 0%, transparent 65%)',
        pointerEvents: 'none',
        animation: 'splashOrb2 18s ease-in-out infinite',
      }} />
      {/* Subtle blue — bottom-left */}
      <div style={{
        position: 'absolute',
        bottom: '0%', left: '-80px',
        width: '500px', height: '500px',
        background: 'radial-gradient(circle, rgba(0,119,255,0.05) 0%, transparent 65%)',
        pointerEvents: 'none',
        animation: 'splashOrb3 12s ease-in-out infinite',
      }} />

      {/* ── Scan line ── */}
      <div style={{
        position: 'absolute',
        left: 0, right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(0,119,255,0.35), transparent)',
        pointerEvents: 'none',
        animation: 'splashScan 3.5s cubic-bezier(0.4, 0, 0.6, 1) forwards',
        animationDelay: '0.1s',
      }} />

      {/* ── Decorative lines ── */}
      <div style={{
        position: 'absolute', top: '30%', left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(0,119,255,0.18), transparent)',
        pointerEvents: 'none',
        animation: 'splashLinePulse 2.5s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', bottom: '30%', left: 0, right: 0, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(0,119,255,0.18), transparent)',
        pointerEvents: 'none',
        animation: 'splashLinePulse 2.5s ease-in-out infinite 1.25s',
      }} />

      {/* ── Center glow behind text ── */}
      <div style={{
        position: 'absolute',
        width: '600px', height: '300px',
        background: 'radial-gradient(ellipse at 50% 50%, rgba(0,119,255,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
        filter: 'blur(20px)',
      }} />

      {/* ── 3 řádky textu ── */}
      <div style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '6px',
        textAlign: 'center',
        zIndex: 1,
      }}>
        {/* BUDUJEME */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={showBudujeme ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={bigText}
        >
          BUDUJEME
        </motion.p>

        {/* Rotující slovo */}
        <div style={{
          position: 'relative',
          width: 'clamp(300px, 50vw, 700px)',
          height: 'clamp(60px, 9vw, 100px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
          opacity: showWord ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}>
          <AnimatePresence>
            <motion.span
              key={wordIndex}
              initial={{ opacity: 0, y: 22, filter: 'blur(8px)', scale: 0.8 }}
              animate={{
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                scale: 1,
                textShadow: isFinal
                  ? '0 0 40px rgba(0,119,255,0.3)'
                  : '0 0 0px rgba(0,119,255,0)',
              }}
              exit={{ opacity: 0, y: -22, filter: 'blur(8px)', scale: 0.8 }}
              transition={{
                opacity:    { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
                y:          { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
                filter:     { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
                scale:      { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
                textShadow: { duration: 0.5, ease: 'easeOut' },
              }}
              style={gradientText}
            >
              {WORDS[wordIndex]}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* ASISTENTY */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={showAsistenty ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={bigText}
        >
          ASISTENTY
        </motion.p>
      </div>

      {/* ── Logo dole — bílý obrázek ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={showLogo ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          bottom: '36px',
          zIndex: 2,
        }}
      >
        <Image
          src="/bile logo bez pozadi.png"
          alt="L9 AI Studios"
          width={110}
          height={44}
          style={{ objectFit: 'contain', opacity: 0.55, filter: 'brightness(1)' }}
          priority
        />
      </motion.div>
    </motion.div>
  );
}
