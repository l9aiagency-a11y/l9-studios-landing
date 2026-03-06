'use client';

import Image from 'next/image';
import { useLanguage } from '@/lib/i18n';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const columnHeadingStyle: React.CSSProperties = {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    color: 'rgba(255,255,255,0.25)',
    marginBottom: '16px',
  };

  const linkStyle: React.CSSProperties = {
    fontSize: '14px',
    color: 'rgba(255,255,255,0.4)',
    textDecoration: 'none',
    transition: 'color 0.2s',
  };

  const listStyle: React.CSSProperties = {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  };

  return (
    <footer
      style={{
        backgroundColor: 'rgba(255,255,255,0.02)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        paddingTop: '60px',
        paddingBottom: '20px',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 56px' }}>

        {/* 4-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10">

          {/* Col 1: Brand */}
          <div>
            <div style={{ marginBottom: '12px' }}>
              <Image
                src="/bile logo bez pozadi.png"
                alt="L9 AI Studios"
                width={90}
                height={36}
                style={{ objectFit: 'contain' }}
              />
            </div>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.6, marginBottom: '20px' }}>
              {t('footer.brandTagline')}
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              {/* Instagram */}
              <a
                href="#"
                aria-label="Instagram"
                style={{ color: 'rgba(255,255,255,0.3)', transition: 'color 0.2s' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#0077FF'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.3)'; }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href="#"
                aria-label="LinkedIn"
                style={{ color: 'rgba(255,255,255,0.3)', transition: 'color 0.2s' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#0077FF'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.3)'; }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <p style={columnHeadingStyle}>{t('footer.offer')}</p>
            <ul style={listStyle}>
              {[
                { labelKey: 'footer.aiAssistants', href: '/' },
                { labelKey: 'nav.webDev', href: '/coming-soon' },
                { labelKey: 'footer.pricing', href: '/#pricing' },
                { labelKey: 'footer.faq', href: '/#faq' },
              ].map((item) => (
                <li key={item.labelKey}>
                  <a
                    href={item.href}
                    style={linkStyle}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#FFFFFF'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}
                  >
                    {t(item.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <p style={columnHeadingStyle}>{t('footer.contact')}</p>
            <ul style={listStyle}>
              <li>
                <a
                  href="mailto:info@L9studios.ai"
                  style={linkStyle}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#FFFFFF'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}
                >
                  info@L9studios.ai
                </a>
              </li>
              <li style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>
                {t('footer.location')}
              </li>
            </ul>
          </div>

          {/* Col 4: Legal */}
          <div>
            <p style={columnHeadingStyle}>{t('footer.legal')}</p>
            <ul style={listStyle}>
              <li>
                <a
                  href="/obchodni-podminky"
                  style={linkStyle}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#FFFFFF'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}
                >
                  {t('footer.terms')}
                </a>
              </li>
              <li>
                <a
                  href="/gdpr"
                  style={linkStyle}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#FFFFFF'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}
                >
                  {t('footer.privacy')}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '20px', textAlign: 'center' }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: 'rgba(255,255,255,0.15)', letterSpacing: '0.5px' }}>
            © {currentYear} L9 AI Studios. {t('footer.copyright')}
          </p>
        </div>

      </div>
    </footer>
  );
}
