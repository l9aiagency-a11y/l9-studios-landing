'use client';

import Image from 'next/image';

export default function CCFooter() {
  return (
    <footer style={{
      padding: '32px 24px',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      background: '#09090B',
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '16px',
      maxWidth: '100%',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Image src="/bile logo bez pozadi.png" alt="L9 Studios" width={72} height={28} style={{ objectFit: 'contain', opacity: 0.7 }} />
        <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: '12px', color: '#52525B' }}>
          © 2026 L9 Studios. Všechna práva vyhrazena.
        </span>
      </div>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {[
          { label: 'Ochrana soukromí', href: '/gdpr' },
          { label: 'Obchodní podmínky', href: '/obchodni-podminky' },
          { label: 'info@l9studios.ai', href: 'mailto:info@l9studios.ai' },
        ].map(link => (
          <a
            key={link.href}
            href={link.href}
            style={{ fontFamily: "'Outfit', sans-serif", fontSize: '12px', color: '#52525B', textDecoration: 'none', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#A1A1AA')}
            onMouseLeave={e => (e.currentTarget.style.color = '#52525B')}
          >
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
