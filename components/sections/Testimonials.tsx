'use client';

import { motion, AnimatePresence } from 'framer-motion';
import FadeUp from '@/components/ui/FadeUp';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/i18n';

function Stars() {
  return (
    <div className="flex gap-1 mb-5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 20 20" fill="#FBBF24">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function QuoteIcon() {
  return (
    <svg width="28" height="22" viewBox="0 0 28 22" fill="none" className="mb-4 opacity-40">
      <path d="M0 22V13.64C0 9.97333 0.906667 7.01333 2.72 4.76C4.53333 2.50667 7.17333 1.01333 10.64 0.279999L11.76 2.2C9.6 2.77333 7.97333 3.81333 6.88 5.32C5.78667 6.82667 5.24 8.38667 5.24 10H10.52V22H0ZM16.72 22V13.64C16.72 9.97333 17.6267 7.01333 19.44 4.76C21.2533 2.50667 23.8933 1.01333 27.36 0.279999L28.48 2.2C26.32 2.77333 24.6933 3.81333 23.6 5.32C22.5067 6.82667 21.96 8.38667 21.96 10H27.24V22H16.72Z" fill="#4DA6FF" />
    </svg>
  );
}

export default function Testimonials() {
  const { t } = useLanguage();

  const testimonials = [
    {
      quote: t('testimonials.t1_quote'),
      author: t('testimonials.t1_author'),
      role: t('testimonials.t1_role'),
      initials: 'JM',
    },
    {
      quote: t('testimonials.t2_quote'),
      author: t('testimonials.t2_author'),
      role: t('testimonials.t2_role'),
      initials: 'TK',
    },
  ];

  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  function goTo(index: number) {
    setDirection(index > active ? 1 : -1);
    setActive(index);
  }

  function prev() {
    setDirection(-1);
    setActive((p) => (p - 1 + testimonials.length) % testimonials.length);
  }

  function next() {
    setDirection(1);
    setActive((p) => (p + 1) % testimonials.length);
  }

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-24 px-6"
      style={{ backgroundColor: '#050505' }}
    >
      {/* Subtle glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(0,119,255,0.06) 0%, transparent 70%)' }}
      />

      <div className="relative w-full max-w-[720px] mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <FadeUp>
            <p className="section-label" style={{ justifyContent: 'center' }}>{t('testimonials.label')}</p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2
              className="font-bold text-white"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(28px, 4vw, 44px)', letterSpacing: '-1.5px' }}
            >
              {t('testimonials.heading')}
            </h2>
          </FadeUp>
        </div>

        {/* Card */}
        <div
          className="relative rounded-2xl p-8 sm:p-10"
          style={{
            backgroundColor: 'rgba(255,255,255,0.02)',
            backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 0 40px rgba(0,119,255,0.06), 0 16px 48px rgba(0,0,0,0.3)',
          }}
        >
          {/* Top glow line */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(0,119,255,0.4), transparent)' }}
          />

          <div style={{ minHeight: '200px' }}>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active}
                custom={direction}
                initial={{ opacity: 0, x: direction * 32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -32 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
              >
                <QuoteIcon />
                <Stars />

                <p
                  className="text-gray-100 leading-relaxed mb-8"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 'clamp(17px, 2.2vw, 21px)',
                    fontWeight: 400,
                  }}
                >
                  {testimonials[active].quote}
                </p>

                {/* Author row */}
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div
                    className="w-11 h-11 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold text-white/80"
                    style={{
                      background: 'linear-gradient(135deg, rgba(0,119,255,0.3), rgba(0,119,255,0.1))',
                      border: '1px solid rgba(0,119,255,0.25)',
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    {testimonials[active].initials}
                  </div>
                  <div>
                    <p className="text-white text-[15px] font-semibold leading-tight" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {testimonials[active].author}
                    </p>
                    <p className="text-[#6B6B6B] text-[13px] mt-0.5" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {testimonials[active].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center items-center gap-5 mt-8">
          <button
            onClick={prev}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#A0A0A0] transition-all duration-200 hover:text-[#4DA6FF]"
            style={{ backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.1)' }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(0,119,255,0.4)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="h-[6px] rounded-full transition-all duration-300 border-none p-0 cursor-pointer"
                style={{
                  width: i === active ? '20px' : '6px',
                  backgroundColor: i === active ? '#0077FF' : 'rgba(255,255,255,0.2)',
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#A0A0A0] transition-all duration-200 hover:text-[#4DA6FF]"
            style={{ backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.1)' }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(0,119,255,0.4)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
