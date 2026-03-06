'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';

function SuccessContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get('email') ?? 'váš email';

  return (
    <main style={{
      backgroundColor: '#050505',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Inter', sans-serif",
      padding: '40px 24px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* ambient glow */}
      <motion.div
        style={{
          position: 'absolute', width: 600, height: 600, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(46,213,115,0.08) 0%, transparent 70%)',
          top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
          filter: 'blur(60px)', pointerEvents: 'none',
        }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div style={{ position: 'relative', textAlign: 'center', maxWidth: 520 }}>

        {/* animated checkmark */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.1 }}
          style={{ marginBottom: 32, display: 'flex', justifyContent: 'center' }}
        >
          <div style={{
            width: 88, height: 88, borderRadius: '50%',
            background: 'rgba(46,213,115,0.1)',
            border: '1.5px solid rgba(46,213,115,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <motion.path
                d="M8 21L16 29L32 13"
                stroke="#2ed573"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
              />
            </svg>
          </div>
        </motion.div>

        {/* heading */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          style={{
            fontSize: 28, fontWeight: 700, color: '#FFFFFF',
            letterSpacing: '-0.5px', margin: '0 0 16px',
          }}
        >
          Objednávka odeslána! ✅
        </motion.h1>

        {/* sub lines */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          style={{ fontSize: 16, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, margin: '0 0 12px' }}
        >
          Na <strong style={{ color: '#4DA6FF' }}>{email}</strong> jsme poslali potvrzení
          s&nbsp;fakturou a dalšími kroky.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          style={{ fontSize: 14, color: 'rgba(255,255,255,0.35)', lineHeight: 1.6, margin: '0 0 40px' }}
        >
          Po přijetí platby vám do 24 hodin spustíme AI asistenta.
        </motion.p>

        {/* info card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.95 }}
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 16, padding: '20px 24px',
            marginBottom: 36,
          }}
        >
          {[
            { icon: '📧', text: 'Zkontrolujte email včetně složky spam' },
            { icon: '💳', text: 'Uhraďte fakturu QR kódem nebo převodem' },
            { icon: '🚀', text: 'Do 24h od platby váš AI asistent živě' },
          ].map(({ icon, text }) => (
            <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0' }}>
              <span style={{ fontSize: 18, flexShrink: 0 }}>{icon}</span>
              <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', textAlign: 'left' }}>{text}</span>
            </div>
          ))}
        </motion.div>

        {/* back link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <a
            href="/"
            style={{
              fontSize: 14, color: '#4DA6FF',
              textDecoration: 'none', transition: 'color 0.2s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#0077FF'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#4DA6FF'; }}
          >
            ← Zpět na hlavní stránku
          </a>
        </motion.div>
      </div>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <Suspense>
      <SuccessContent />
    </Suspense>
  );
}
