'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../i18n/LanguageContext';

const font = "'Inter', sans-serif";
const ORANGE = '#FF6B00';

interface Props {
  onSubmit: (url: string) => void | Promise<void>;
  loading: boolean;
  error?: string;
}

function isValidUrl(input: string): boolean {
  try {
    const withProto = input.startsWith('http') ? input : `https://${input}`;
    const url = new URL(withProto);
    return !!url.hostname.includes('.');
  } catch {
    return false;
  }
}

export default function AuditInput({ onSubmit, loading, error: externalError }: Props) {
  const { t } = useLanguage();
  const [value, setValue] = useState('');
  const [localError, setLocalError] = useState('');
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const error = externalError || localError;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) {
      setLocalError(t.audit.errors.emptyUrl);
      return;
    }
    if (!isValidUrl(trimmed)) {
      setLocalError(t.audit.errors.invalidUrl);
      return;
    }
    setLocalError('');
    const url = trimmed.startsWith('http') ? trimmed : `https://${trimmed}`;
    onSubmit(url);
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="wd-audit-input-row"
        style={{ maxWidth: '560px', margin: '0 auto' }}
      >
        <motion.div
          animate={{
            boxShadow: error
              ? '0 0 0 0 transparent'
              : focused
                ? '0 4px 30px rgba(255,107,0,0.12)'
                : '0 2px 20px rgba(0,0,0,0.06)',
          }}
          transition={{ duration: 0.3 }}
          style={{
            display: 'flex',
            borderRadius: '16px',
            border: error ? '2px solid #EF4444' : focused ? `2px solid ${ORANGE}` : '2px solid #e0e0e0',
            overflow: 'hidden',
            transition: 'border-color 0.25s ease',
          }}
          className="wd-audit-input-wrapper"
        >
          <input
            type="text"
            value={value}
            onChange={(e) => { setValue(e.target.value); setLocalError(''); }}
            placeholder="Zadejte URL vašeho webu..."
            disabled={loading}
            style={{
              flex: 1, padding: '14px 20px', minWidth: 0,
              fontFamily: font, fontSize: '16px', color: '#1A1A1A',
              border: 'none', background: '#FFFFFF',
              outline: 'none',
            }}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          />
          <motion.button
            type="submit"
            disabled={loading}
            whileTap={!loading ? { scale: 0.97 } : undefined}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
              fontFamily: font, fontSize: '16px', fontWeight: 600,
              color: '#FFFFFF',
              background: loading ? '#FFa366' : hovered ? '#E55D00' : ORANGE,
              border: 'none', borderRadius: 0,
              padding: '14px 28px', cursor: loading ? 'not-allowed' : 'pointer',
              whiteSpace: 'nowrap',
              transition: 'background 0.25s ease',
              flexShrink: 0,
            }}
          >
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  style={{ display: 'inline-block', width: '16px', height: '16px' }}
                >
                  ◌
                </motion.span>
                {t.audit.buttonLoading}
              </span>
            ) : (
              <>Analyzovat →</>
            )}
          </motion.button>
        </motion.div>
      </form>

      {/* Subtext */}
      <p style={{
        fontFamily: font, fontSize: '13px', color: '#9CA3AF',
        textAlign: 'center', margin: '10px 0 0',
      }}>
        Zdarma, bez registrace
      </p>

      {/* Error message */}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          style={{
            fontFamily: font, fontSize: '13px', color: '#EF4444',
            margin: '8px auto 0', maxWidth: '560px', textAlign: 'center',
          }}
        >
          {error}
        </motion.p>
      )}

      <style>{`
        @media (max-width: 640px) {
          .wd-audit-input-wrapper {
            flex-direction: column !important;
            border-radius: 16px !important;
          }
          .wd-audit-input-wrapper input {
            border-radius: 16px 16px 0 0 !important;
          }
          .wd-audit-input-wrapper button {
            border-radius: 0 0 16px 16px !important;
          }
        }
      `}</style>
    </div>
  );
}
