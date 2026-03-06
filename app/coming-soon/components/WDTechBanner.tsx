'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

/* ─── Inline SVG logos ─────────────────────────────────────────── */

function NextJsLogo() {
  return (
    <svg viewBox="0 0 394 80" fill="currentColor" aria-label="Next.js">
      <path d="M261.919 0.0330722H330.547V12.7H303.323V79.339H289.71V12.7H261.919V0.0330722Z"/>
      <path d="M149.052 0.0330722V79.339H227.867V66.672H162.664V45.4246H221.402V32.7577H162.664V12.7H227.867V0.0330722H149.052Z"/>
      <path d="M0 0.0330722H16.6714L96.4471 59.5308V0.0330722H110.06V79.339H93.7097L13.6629 19.4679V79.339H0V0.0330722Z"/>
      <path d="M343.88 0.0330722H357.493V79.339H343.88V0.0330722Z"/>
      <path d="M372.459 0.0330722H394L366.469 40.0159L394 79.339H371.884L350.459 49.5731L328.73 79.339H307.304L334.835 40.0159L307.304 0.0330722H329.42L350.459 29.7918L372.459 0.0330722Z" transform="translate(0 0)"/>
    </svg>
  );
}

function VercelLogo() {
  return (
    <svg viewBox="0 0 283 64" fill="currentColor" aria-label="Vercel">
      <path d="M141.68 16.25c-11.04 0-19 7.2-19 18s8.96 18 20 18c6.67 0 12.55-2.64 16.19-7.09l-7.65-4.42c-2.02 2.21-5.09 3.5-8.54 3.5-4.79 0-8.86-2.5-10.37-6.5h28.02c.22-1.12.35-2.28.35-3.5 0-10.79-7.96-18-19-18zm-9.46 14.5c1.25-3.99 4.67-6.5 9.45-6.5 4.79 0 8.21 2.51 9.45 6.5h-18.9zM248.72 16.25c-11.04 0-19 7.2-19 18s8.96 18 20 18c6.67 0 12.55-2.64 16.19-7.09l-7.65-4.42c-2.02 2.21-5.09 3.5-8.54 3.5-4.79 0-8.86-2.5-10.37-6.5h28.02c.22-1.12.35-2.28.35-3.5 0-10.79-7.96-18-19-18zm-9.45 14.5c1.25-3.99 4.67-6.5 9.45-6.5 4.79 0 8.21 2.51 9.45 6.5h-18.9zM200.24 34c0 6 3.92 10 10 10 4.12 0 7.21-1.87 8.8-4.92l7.68 4.43c-3.18 5.3-9.14 8.49-16.48 8.49-11.05 0-19-7.2-19-18s7.96-18 19-18c7.34 0 13.29 3.19 16.48 8.49l-7.68 4.43c-1.59-3.05-4.68-4.92-8.8-4.92-6.07 0-10 4-10 10zm82.48-29v46h-9V5h9zM36.95 0L73.9 64H0L36.95 0zm92.38 5l-27.71 48L73.91 5H84.3l17.32 30 17.32-30h10.39zm58.91 12v9.69c-1-.29-2.06-.49-3.2-.49-5.81 0-10 4-10 10V51h-9V17h9v4.7c1.82-3.2 5.08-4.7 9.2-4.7.6 0 1.15.07 4 .49z"/>
    </svg>
  );
}

function ReactLogo() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-label="React">
      <circle cx="50" cy="50" r="7.5" fill="currentColor" stroke="none"/>
      <ellipse cx="50" cy="50" rx="46" ry="17.5" strokeWidth="3.5"/>
      <ellipse cx="50" cy="50" rx="46" ry="17.5" strokeWidth="3.5" transform="rotate(60 50 50)"/>
      <ellipse cx="50" cy="50" rx="46" ry="17.5" strokeWidth="3.5" transform="rotate(120 50 50)"/>
    </svg>
  );
}

function TailwindLogo() {
  return (
    <svg viewBox="0 0 262 33" fill="currentColor" aria-label="Tailwind CSS">
      <path fillRule="evenodd" clipRule="evenodd" d="M16 0C10.667 0 7.333 2.667 6 8c2-2.667 4.333-3.667 7-3 1.523.404 2.611 1.521 3.815 2.755C18.774 9.773 20.922 12 26 12c5.333 0 8.667-2.667 10-8-2 2.667-4.333 3.667-7 3-1.523-.404-2.611-1.521-3.815-2.755C23.226 2.227 21.078 0 16 0zM6 12C.667 12-2.667 14.667-4 20c2-2.667 4.333-3.667 7-3 1.523.404 2.611 1.521 3.815 2.755C8.774 21.773 10.922 24 16 24c5.333 0 8.667-2.667 10-8-2 2.667-4.333 3.667-7 3-1.523-.404-2.611-1.521-3.815-2.755C13.226 14.227 11.078 12 6 12z"/>
      <path d="M46.716 12.454h3.888v14.008h-3.888V12.454zm13.205 0h5.436l-5.828 14.008h-4.284l-5.828-14.008h5.436l2.534 8.148 2.534-8.148zm10.27 0h7.448c4.354 0 7.028 2.534 7.028 7.004 0 4.47-2.674 7.004-7.028 7.004h-7.448V12.454zm7.168 10.808c2.198 0 3.472-1.274 3.472-3.804s-1.274-3.804-3.472-3.804h-3.28v7.608h3.28zm9.142-10.808h3.888v14.008h-3.888V12.454zm13.149 10.976c1.526 0 2.478-.7 2.478-1.722 0-.896-.728-1.456-2.24-1.568l-1.484-.112c-2.996-.224-4.76-1.792-4.76-4.298 0-2.786 2.17-4.62 5.768-4.62 2.94 0 5.25 1.316 5.908 3.5l-3.444.784c-.364-1.204-1.274-1.848-2.548-1.848-1.4 0-2.24.644-2.24 1.666 0 .868.7 1.4 2.156 1.512l1.484.112c3.052.224 4.872 1.848 4.872 4.368 0 2.87-2.268 4.76-6.132 4.76-3.136 0-5.614-1.4-6.244-3.78l3.556-.756c.364 1.26 1.4 1.988 2.87 1.988v.012zm8.54-10.976h3.888v5.432h5.488v-5.432h3.888v14.008h-3.888v-5.376h-5.488v5.376h-3.888V12.454zm19.3 0v14.008h-3.888V12.454h3.888zm13.43 3.22v10.788h-3.888V15.674h-4.088v-3.22h12.064v3.22h-4.088zm11.144-3.22h5.656l4.648 14.008h-4.116l-.784-2.716h-5.152l-.784 2.716h-4.116l4.648-14.008zm3.892 8.232l-1.68-5.824-1.68 5.824h3.36z"/>
    </svg>
  );
}

function TypeScriptLogo() {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-label="TypeScript">
      <rect width="100" height="100" rx="10"/>
      <path fill="white" d="M22 52h12v-5H10v5h12v34h-2v5h14v-5h-2V52zm22 29c0 3.6 2.4 8.6 12 8.6 8.5 0 13-4.5 13-11 0-6-3.5-9.2-10.8-11.4l-2.6-.8c-4-1.2-5.6-2.5-5.6-5 0-2.3 1.7-3.9 4.7-3.9 3.3 0 5 1.7 5.4 5h8.5C68 56.6 63.8 52 55.7 52c-7.8 0-13 4.3-13 10.7 0 5.9 3.5 9.2 10.3 11.3l2.6.8c4.3 1.3 6.2 2.7 6.2 5.4 0 2.5-2 4.3-5.5 4.3-4 0-6.2-2.2-6.6-6.5H44z"/>
    </svg>
  );
}

function AnthropicLogo() {
  return (
    <svg viewBox="0 0 200 50" fill="currentColor" aria-label="Anthropic">
      <path d="M28.5 5L50 45H7L28.5 5zm-4.8 11.4L14 38.6h19.4L23.7 16.4z"/>
      <text x="60" y="35" fontFamily="'Inter', system-ui, sans-serif" fontSize="22" fontWeight="600" letterSpacing="-0.5">Anthropic</text>
    </svg>
  );
}

const LOGOS = [
  { id: 'nextjs',     el: <NextJsLogo />,     label: 'Next.js'     },
  { id: 'vercel',     el: <VercelLogo />,     label: 'Vercel'      },
  { id: 'react',      el: <ReactLogo />,      label: 'React'       },
  { id: 'tailwind',   el: <TailwindLogo />,   label: 'Tailwind CSS' },
  { id: 'typescript', el: <TypeScriptLogo />, label: 'TypeScript'  },
  { id: 'anthropic',  el: <AnthropicLogo />,  label: 'Anthropic'   },
];

export default function WDTechBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      ref={ref}
      className="border-y border-gray-100 bg-white py-12 md:py-14"
    >
      <div className="max-w-5xl mx-auto px-6">

        {/* Datový důkaz */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-10 text-sm md:text-base font-medium text-gray-500 leading-relaxed"
        >
          ⚡️ Weby s načítáním pod 1 vteřinu mají prokazatelně{' '}
          <span className="font-bold text-gray-900">o 30 % vyšší konverze.</span>{' '}
          Proto nestavíme na pomalých šablonách, ale na technologiích gigantů.
        </motion.p>

        {/* Logo cloud */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-14"
        >
          {LOGOS.map(({ id, el, label }, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              title={label}
              className="grayscale opacity-35 hover:opacity-70 transition-opacity duration-300 h-7 md:h-9 w-auto object-contain flex items-center"
              style={{ maxWidth: id === 'react' ? '36px' : id === 'typescript' ? '36px' : '120px' }}
            >
              {el}
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
