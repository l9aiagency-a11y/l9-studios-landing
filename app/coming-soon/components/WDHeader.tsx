'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Bot, Globe, Sparkles, Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { Lang } from '../i18n/translations';

const MOBILE_NAV = [
  { key: 'home',       href: '/',           icon: Bot,      label: 'AI Asistent' },
  { key: 'webdesign',  href: '/coming-soon', icon: Globe,   label: 'Web' },
  { key: 'ai-content', href: '/ai-content',  icon: Sparkles, label: 'Content' },
];

export default function WDHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const flags: Record<Lang, string> = { EN: '🇬🇧', CZ: '🇨🇿', DE: '🇩🇪' } as never;
  const langMap: { code: Lang; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'cz', label: 'CZ' },
    { code: 'de', label: 'DE' },
  ];

  return (
    <>
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 h-16"
      style={{
        zIndex: 51,
        backdropFilter: 'blur(20px)',
        backgroundColor: scrolled ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.92)',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.08)' : '1px solid rgba(0,0,0,0.06)',
        transition: 'all 0.3s ease',
      }}
    >
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', position: 'relative', padding: '0 24px' }}>

        {/* Left: Logo + Language toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
            <Image
              src="/cerne logo bez pozadi.png"
              alt="L9 AI Studios"
              width={100}
              height={40}
              style={{ objectFit: 'contain', position: 'relative', zIndex: 1 }}
              priority
            />
          </Link>

          {/* Language toggle */}
          <div className="hidden md:flex" style={{
            alignItems: 'center',
            gap: '2px',
            background: 'rgba(0,0,0,0.04)',
            border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '100px',
            padding: '3px',
          }}>
            {langMap.map(({ code, label }) => {
              const isActive = lang === code;
              const flag = flags[label as Lang] ?? (label === 'EN' ? '🇬🇧' : label === 'DE' ? '🇩🇪' : '🇨🇿');
              return (
                <button
                  key={code}
                  onClick={() => setLang(code)}
                  style={{
                    position: 'relative',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '10px',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                    color: isActive ? '#FFFFFF' : '#374151',
                    padding: '3px 10px',
                    borderRadius: '100px',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    transition: 'color 0.2s',
                    userSelect: 'none',
                  }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="wd-lang-lamp"
                      style={{
                        position: 'absolute', inset: 0, borderRadius: '100px',
                        backgroundColor: '#FF6B00', zIndex: -1,
                      }}
                      initial={false}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  {flag} {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Center: Route switcher — absolutely centered in viewport */}
        <nav className="hidden md:flex" style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '2px',
            background: 'rgba(0,0,0,0.04)', border: '1px solid rgba(0,0,0,0.08)',
            borderRadius: '100px', padding: '4px',
          }}>
            {/* AI Assistants */}
            <Link
              href="/"
              style={{
                position: 'relative', display: 'inline-flex', alignItems: 'center',
                fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 600,
                letterSpacing: '0.3px', color: '#374151',
                padding: '6px 18px', borderRadius: '100px', textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#09090B')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#374151')}
            >
              {t.header.aiAssistants}
            </Link>

            {/* Web design — active */}
            <span style={{
              position: 'relative', display: 'inline-flex', alignItems: 'center',
              fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 600,
              letterSpacing: '0.3px', color: '#FFFFFF',
              padding: '6px 18px', borderRadius: '100px',
            }}>
              <motion.div
                layoutId="wd-route-lamp"
                style={{
                  position: 'absolute', inset: 0, borderRadius: '100px',
                  backgroundColor: '#FF6B00', zIndex: -1,
                }}
                initial={false}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              >
                <div style={{
                  position: 'absolute', top: '-3px', left: '50%',
                  transform: 'translateX(-50%)', width: '32px', height: '3px',
                  backgroundColor: '#FF6B00', borderRadius: '0 0 4px 4px',
                }}>
                  <div style={{
                    position: 'absolute', width: '48px', height: '16px',
                    background: 'rgba(255,107,0,0.3)', borderRadius: '50%',
                    filter: 'blur(6px)', top: '-4px', left: '-8px',
                  }} />
                </div>
              </motion.div>
              {t.header.webDesign}
            </span>

            {/* AI Content */}
            <Link
              href="/ai-content"
              style={{
                position: 'relative', display: 'inline-flex', alignItems: 'center',
                fontFamily: "'Inter', sans-serif", fontSize: '12px', fontWeight: 600,
                letterSpacing: '0.3px', color: '#374151',
                padding: '6px 18px', borderRadius: '100px', textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#09090B')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#374151')}
            >
              {t.header.aiContent}
            </Link>
          </div>
        </nav>

        {/* Right: section nav + CTA (desktop) | route switcher (mobile) */}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>

          {/* Mobile: hamburger button */}
          <button
            className="flex md:hidden items-center justify-center"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            style={{
              width: '44px', height: '44px', borderRadius: '12px',
              background: 'rgba(0,0,0,0.04)', border: '1px solid rgba(0,0,0,0.08)',
              color: '#374151', cursor: 'pointer',
            }}
          >
            <Menu size={20} />
          </button>

          {/* Desktop: CTA */}
          <div className="hidden md:flex items-center">
          <a
            href="#kontakt"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' });
            }}
            style={{
              padding: '8px 18px',
              borderRadius: '100px',
              background: 'linear-gradient(135deg, #FF6B00, #FF8C00)',
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px', fontWeight: 700,
              color: '#FFFFFF', textDecoration: 'none',
              boxShadow: '0 2px 12px rgba(255,107,0,0.3)',
              transition: 'box-shadow 0.2s ease',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 4px 20px rgba(255,107,0,0.45)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 2px 12px rgba(255,107,0,0.3)'; }}
          >
            {t.header.cta}
          </a>
          </div>{/* end desktop CTA */}

        </div>{/* end right column */}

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
            backgroundColor: 'rgba(255,255,255,0.98)',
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
              src="/cerne logo bez pozadi.png"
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
                background: 'rgba(0,0,0,0.04)', border: '1px solid rgba(0,0,0,0.08)',
                color: '#374151', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <X size={20} />
            </button>
          </div>

          {/* Nav links */}
          <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '8px' }}>
            {MOBILE_NAV.map((item, i) => {
              const isActive = item.key === 'webdesign';
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: 0.05 * i }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '16px',
                      padding: '16px 20px', borderRadius: '16px',
                      fontFamily: "'Inter', sans-serif", fontSize: '20px', fontWeight: 600,
                      color: isActive ? '#1a1a2e' : '#6B7280',
                      background: isActive ? 'rgba(255,107,0,0.06)' : 'transparent',
                      borderLeft: isActive ? '3px solid #FF6B00' : '3px solid transparent',
                      textDecoration: 'none',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <Icon size={22} style={{ color: isActive ? '#FF6B00' : '#6B7280' }} />
                    {item.label}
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
              background: 'rgba(0,0,0,0.04)', border: '1px solid rgba(0,0,0,0.08)',
              borderRadius: '100px', padding: '4px', alignSelf: 'center',
            }}>
              {langMap.map(({ code, label }) => {
                const isActive = lang === code;
                return (
                  <button
                    key={code}
                    onClick={() => setLang(code)}
                    style={{
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: "'Inter', sans-serif", fontSize: '12px', letterSpacing: '1px',
                      textTransform: 'uppercase', fontWeight: 600,
                      color: isActive ? '#FFFFFF' : '#6B7280',
                      padding: '6px 16px', borderRadius: '100px', border: 'none',
                      background: isActive ? '#FF6B00' : 'transparent',
                      cursor: 'pointer', transition: 'all 0.2s',
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* CTA button */}
            <a
              href="#kontakt"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' });
              }}
              style={{
                display: 'block', textAlign: 'center',
                padding: '16px 24px', borderRadius: '14px',
                fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 600,
                color: '#FFFFFF', textDecoration: 'none',
                background: 'linear-gradient(135deg, #FF6B00, #FF8C00)',
                boxShadow: '0 4px 20px rgba(255,107,0,0.3)',
              }}
            >
              {t.header.cta}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
