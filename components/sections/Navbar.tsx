'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Bot, Globe, Sparkles, Menu, X } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { GlassButton } from '@/components/ui/glass-button';

const navItemDefs = [
  { key: 'home', url: '/', icon: Bot, labelKey: 'nav.aiAssistants' },
  { key: 'webdev', url: '/coming-soon', icon: Globe, labelKey: 'nav.webDev' },
  { key: 'ai-content', url: '/ai-content', icon: Sparkles, labelKey: 'nav.aiContent' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const activeKey = pathname === '/coming-soon' ? 'webdev' : pathname?.startsWith('/ai-content') ? 'ai-content' : 'home';
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // /coming-soon has its own WDHeader — hide global Navbar there only
  if (pathname === '/coming-soon') return null;

  const isGreenRoute = activeKey === 'ai-content';
  const accentColor = isGreenRoute ? '#00E87B' : '#0077FF';

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 h-16"
        style={{
          backdropFilter: 'blur(16px)',
          backgroundColor: scrolled ? 'rgba(5,5,5,0.88)' : 'rgba(5,5,5,0.5)',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(255,255,255,0.04)',
          transition: 'all 0.3s ease',
        }}
      >
        <div className="w-full h-full grid grid-cols-2 md:grid-cols-3 items-center px-4 md:pl-8 md:pr-14">

          {/* ── Left: Logo + Language Toggle (desktop only) ── */}
          <div className="flex items-center gap-3">
            <motion.a
              href="/"
              className="flex items-center"
              style={{ position: 'relative', display: 'inline-flex', width: 'fit-content' }}
              whileHover="hovered"
              initial="idle"
              onClick={(e) => {
                if (pathname === '/') {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
            >
              <motion.div
                variants={{ idle: { opacity: 0.3, scale: 1 }, hovered: { opacity: 0.8, scale: 1.3 } }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                style={{
                  position: 'absolute', inset: '-12px',
                  background: 'radial-gradient(ellipse at 50% 60%, rgba(255,255,255,0.15) 0%, transparent 70%)',
                  borderRadius: '50%', pointerEvents: 'none', filter: 'blur(8px)',
                }}
              />
              <motion.div
                variants={{ idle: { scale: 1 }, hovered: { scale: 1.08 } }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <Image
                  src="/bile logo bez pozadi.png"
                  alt="L9 AI Studios"
                  width={80}
                  height={32}
                  className="md:w-[100px] md:h-[40px]"
                  style={{ objectFit: 'contain', position: 'relative', zIndex: 1 }}
                  priority
                />
              </motion.div>
            </motion.a>

            {/* Language toggle — desktop only */}
            <div role="radiogroup" aria-label="Jazyk" className="hidden md:flex" style={{ alignItems: 'center', gap: '2px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '100px', padding: '3px' }}>
              {(['en', 'cs', 'de'] as const).map((l) => {
                const displayLabel = l === 'cs' ? '🇨🇿 CZ' : l === 'de' ? '🇩🇪 DE' : '🇬🇧 EN';
                const isActive = lang === l;
                return (
                  <button
                    key={l}
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => setLang(l)}
                    style={{
                      position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: "'Inter', sans-serif", fontSize: '10px', letterSpacing: '1px',
                      textTransform: 'uppercase', fontWeight: 600,
                      color: isActive ? '#FFFFFF' : '#6B6B6B',
                      padding: '3px 10px', borderRadius: '100px', border: 'none',
                      background: 'transparent', cursor: 'pointer', transition: 'color 0.2s', userSelect: 'none',
                    }}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="lang-lamp"
                        style={{
                          position: 'absolute', inset: 0, borderRadius: '100px',
                          backgroundColor: isGreenRoute ? 'rgba(0,232,123,0.12)' : 'rgba(0,119,255,0.12)',
                          zIndex: -1,
                        }}
                        initial={false}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      >
                        <div style={{
                          position: 'absolute', top: '-3px', left: '50%', transform: 'translateX(-50%)',
                          width: '24px', height: '3px',
                          backgroundColor: accentColor,
                          borderRadius: '0 0 4px 4px',
                        }}>
                          <div style={{ position: 'absolute', width: '36px', height: '14px', background: isGreenRoute ? 'rgba(0,232,123,0.3)' : 'rgba(0,119,255,0.3)', borderRadius: '50%', filter: 'blur(5px)', top: '-4px', left: '-6px' }} />
                        </div>
                      </motion.div>
                    )}
                    {displayLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Center: Tubelight pill nav — desktop only ── */}
          <nav aria-label="Hlavní navigace" className="hidden md:flex justify-center">
            <div className="flex items-center gap-1 rounded-full py-1 px-1"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)' }}>
              {navItemDefs.map((item) => {
                const isActive = activeKey === item.key;
                const isGreen = item.key === 'ai-content';
                const itemAccentColor = isGreen ? '#00E87B' : '#0077FF';
                const accentBg = isGreen ? 'rgba(0,232,123,0.12)' : 'rgba(0,119,255,0.12)';
                const accentGlow = isGreen ? 'rgba(0,232,123,0.3)' : 'rgba(0,119,255,0.3)';
                return (
                  <Link
                    key={item.key}
                    href={item.url}
                    prefetch={true}
                    className="relative"
                    style={{
                      display: 'inline-flex', alignItems: 'center',
                      fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 600, letterSpacing: '0.3px',
                      color: isActive ? '#FFFFFF' : '#6B6B6B',
                      padding: '6px 18px', borderRadius: '100px', textDecoration: 'none',
                      transition: 'color 0.2s', position: 'relative',
                    }}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="navbar-lamp"
                        style={{
                          position: 'absolute', inset: 0, borderRadius: '100px',
                          backgroundColor: accentBg, zIndex: -1,
                        }}
                        initial={false}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      >
                        <div style={{
                          position: 'absolute', top: '-3px', left: '50%', transform: 'translateX(-50%)',
                          width: '32px', height: '3px', backgroundColor: itemAccentColor, borderRadius: '0 0 4px 4px',
                        }}>
                          <div style={{ position: 'absolute', width: '48px', height: '16px', background: accentGlow, borderRadius: '50%', filter: 'blur(6px)', top: '-4px', left: '-8px' }} />
                        </div>
                      </motion.div>
                    )}
                    {t(item.labelKey)}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* ── Right: CTA (desktop) | Hamburger (mobile) ── */}
          <div className="flex items-center justify-end gap-2">

            {/* Mobile: hamburger button */}
            <button
              className="flex md:hidden items-center justify-center"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              style={{
                width: '44px', height: '44px', borderRadius: '12px',
                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                color: '#FFFFFF', cursor: 'pointer',
              }}
            >
              <Menu size={20} />
            </button>

            {/* Desktop: GlassButton CTA */}
            <div className="hidden md:flex items-center">
              <a href="#pricing" style={{ textDecoration: 'none' }}>
                <GlassButton size="sm">{t('nav.start')}</GlassButton>
              </a>
            </div>

          </div>
        </div>
      </motion.header>

      {/* ── Mobile fullscreen menu overlay ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
            style={{
              position: 'fixed', inset: 0, zIndex: 60,
              backgroundColor: 'rgba(5,5,5,0.97)',
              backdropFilter: 'blur(20px)',
              display: 'flex', flexDirection: 'column',
              padding: '0 24px',
            }}
          >
            {/* Top bar: logo + close */}
            <div style={{
              height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              flexShrink: 0,
            }}>
              <Image
                src="/bile logo bez pozadi.png"
                alt="L9 AI Studios"
                width={80}
                height={32}
                style={{ objectFit: 'contain' }}
              />
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                style={{
                  width: '44px', height: '44px', borderRadius: '12px',
                  background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
                  color: '#FFFFFF', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Nav links */}
            <nav aria-label="Mobilní navigace" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '8px' }}>
              {navItemDefs.map((item, i) => {
                const isActive = activeKey === item.key;
                const isGreen = item.key === 'ai-content';
                const itemAccent = isGreen ? '#00E87B' : '#0077FF';
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.key}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: 0.05 * i }}
                  >
                    <Link
                      href={item.url}
                      onClick={() => setMenuOpen(false)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '16px',
                        padding: '16px 20px', borderRadius: '16px',
                        fontFamily: "'Inter', sans-serif", fontSize: '20px', fontWeight: 600,
                        color: isActive ? '#FFFFFF' : '#6B6B6B',
                        background: isActive ? 'rgba(255,255,255,0.06)' : 'transparent',
                        borderLeft: isActive ? `3px solid ${itemAccent}` : '3px solid transparent',
                        textDecoration: 'none',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <Icon size={22} style={{ color: isActive ? itemAccent : '#6B6B6B' }} />
                      {t(item.labelKey)}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Bottom: language toggle + CTA */}
            <div style={{ flexShrink: 0, paddingBottom: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Language toggle */}
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px',
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '100px', padding: '4px', alignSelf: 'center',
              }}>
                {(['en', 'cs', 'de'] as const).map((l) => {
                  const displayLabel = l === 'cs' ? '🇨🇿 CZ' : l === 'de' ? '🇩🇪 DE' : '🇬🇧 EN';
                  const isActive = lang === l;
                  return (
                    <button
                      key={l}
                      onClick={() => setLang(l)}
                      style={{
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        fontFamily: "'Inter', sans-serif", fontSize: '12px', letterSpacing: '1px',
                        textTransform: 'uppercase', fontWeight: 600,
                        color: isActive ? '#FFFFFF' : '#6B6B6B',
                        padding: '6px 16px', borderRadius: '100px', border: 'none',
                        background: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
                        cursor: 'pointer', transition: 'all 0.2s',
                      }}
                    >
                      {displayLabel}
                    </button>
                  );
                })}
              </div>

              {/* CTA button */}
              <a
                href="#pricing"
                onClick={() => setMenuOpen(false)}
                style={{
                  display: 'block', textAlign: 'center',
                  padding: '16px 24px', borderRadius: '14px',
                  fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 600,
                  color: '#FFFFFF', textDecoration: 'none',
                  background: `linear-gradient(135deg, ${accentColor}, ${isGreenRoute ? '#00C466' : '#4DA6FF'})`,
                  boxShadow: `0 4px 20px ${isGreenRoute ? 'rgba(0,232,123,0.3)' : 'rgba(0,119,255,0.3)'}`,
                }}
              >
                {t('nav.start')}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
