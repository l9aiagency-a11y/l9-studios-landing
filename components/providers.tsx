'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { LanguageProvider, useLanguage } from '@/lib/i18n'

function LanguageOverlay() {
  const { transitioning, lang } = useLanguage()
  return (
    <AnimatePresence>
      {transitioning && (
        <motion.div
          key="lang-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: '#050505',
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '13px',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: '#0077FF',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: '#0077FF',
                boxShadow: '0 0 10px rgba(0,119,255,0.8)',
              }}
            />
            {lang === 'cs' ? 'English' : 'Čeština'}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <LanguageOverlay />
      <PageTransition>{children}</PageTransition>
    </LanguageProvider>
  )
}
