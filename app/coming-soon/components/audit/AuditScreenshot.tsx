'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const font = "'Inter', sans-serif";
const BLUE = '#0077FF';

interface Props {
  url: string;
  screenshots?: { desktop: string; mobile: string } | null;
}

export default function AuditScreenshot({ url, screenshots }: Props) {
  const [tab, setTab] = useState<'desktop' | 'mobile'>('desktop');
  const hasReal = !!screenshots;

  return (
    <div>
      {/* Browser frame */}
      <div style={{
        background: '#FFFFFF', borderRadius: '16px',
        border: '1px solid #E5E7EB', overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0,0,0,0.06)',
      }}>
        {/* Browser bar */}
        <div style={{
          background: '#f8f8f8', padding: '10px 14px',
          display: 'flex', alignItems: 'center', gap: '10px',
          borderBottom: '1px solid #E5E7EB',
        }}>
          <div style={{ display: 'flex', gap: '5px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff5f57' }} />
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#febc2e' }} />
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#28c840' }} />
          </div>
          <div style={{
            flex: 1, background: '#FFFFFF', borderRadius: '100px',
            border: '1px solid #e0e0e0', padding: '4px 12px',
            overflow: 'hidden',
          }}>
            <span style={{
              fontFamily: font, fontSize: '10px', color: '#999',
              display: 'block', overflow: 'hidden',
              textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>{url}</span>
          </div>
        </div>

        {/* Screenshot content */}
        {hasReal ? (
          <div style={{ maxHeight: '500px', overflow: 'hidden' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={tab === 'desktop' ? screenshots.desktop : screenshots.mobile}
              alt={`${tab} screenshot of ${url}`}
              style={{ width: '100%', display: 'block' }}
            />
          </div>
        ) : (
          tab === 'desktop' ? <DesktopWireframe /> : <MobileWireframe />
        )}
      </div>

      {/* Tab switcher */}
      <div style={{
        display: 'flex', gap: '4px', marginTop: '12px',
        background: '#F3F4F6', borderRadius: '10px', padding: '3px',
        width: 'fit-content', margin: '12px auto 0',
      }}>
        {(['desktop', 'mobile'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              fontFamily: font, fontSize: '12px', fontWeight: 600,
              padding: '6px 16px', borderRadius: '8px', border: 'none',
              cursor: 'pointer',
              background: tab === t ? BLUE : 'transparent',
              color: tab === t ? '#FFFFFF' : '#6B7280',
              transition: 'all 0.2s ease',
            }}
          >
            {t === 'desktop' ? '🖥 Desktop' : '📱 Mobil'}
          </button>
        ))}
      </div>
    </div>
  );
}

/* Desktop wireframe mockup */
function DesktopWireframe() {
  return (
    <div style={{ padding: '20px', background: '#fafafa' }}>
      {/* Nav bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ width: '60px', height: '14px', borderRadius: '4px', background: '#e0e0e0' }} />
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ width: '40px', height: '8px', borderRadius: '3px', background: '#e8e8e8' }} />
          <div style={{ width: '40px', height: '8px', borderRadius: '3px', background: '#e8e8e8' }} />
          <div style={{ width: '40px', height: '8px', borderRadius: '3px', background: '#e8e8e8' }} />
        </div>
      </div>

      {/* Hero */}
      <div style={{
        height: '80px', borderRadius: '8px',
        background: 'linear-gradient(135deg, #e0e0e0, #d0d0d0)',
        marginBottom: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '10px', color: '#bbb', fontWeight: 600 }}>
          HERO BANNER
        </span>
      </div>

      {/* Content grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginBottom: '14px' }}>
        {[1, 2, 3].map((i) => (
          <div key={i} style={{
            height: '50px', borderRadius: '6px', background: '#e8e8e8',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ width: '24px', height: '24px', borderRadius: '4px', background: '#d8d8d8' }} />
          </div>
        ))}
      </div>

      {/* Text lines */}
      <div style={{ marginBottom: '14px' }}>
        <div style={{ height: '6px', background: '#e0e0e0', borderRadius: '3px', width: '70%', marginBottom: '6px' }} />
        <div style={{ height: '6px', background: '#e8e8e8', borderRadius: '3px', width: '100%', marginBottom: '6px' }} />
        <div style={{ height: '6px', background: '#e8e8e8', borderRadius: '3px', width: '85%' }} />
      </div>

      {/* CTA placeholder */}
      <motion.div
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ type: 'tween', duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          height: '28px', borderRadius: '6px',
          border: '2px dashed #d0d0d0', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '9px', color: '#ccc', fontWeight: 500 }}>
          CTA?
        </span>
      </motion.div>
    </div>
  );
}

/* Mobile wireframe mockup — phone frame style */
function MobileWireframe() {
  return (
    <div style={{ padding: '20px', background: '#fafafa', display: 'flex', justifyContent: 'center' }}>
      <div style={{
        width: '180px', border: '3px solid #333', borderRadius: '28px',
        background: '#fff', overflow: 'hidden', padding: '0',
      }}>
        {/* Notch */}
        <div style={{
          width: '60px', height: '16px', background: '#333',
          borderRadius: '0 0 12px 12px', margin: '0 auto',
        }} />

        <div style={{ padding: '8px 10px' }}>
          {/* Header */}
          <div style={{
            background: '#e8e8e8', borderRadius: '4px', padding: '6px 8px',
            marginBottom: '8px',
          }}>
            <div style={{ width: '50px', height: '6px', borderRadius: '2px', background: '#d0d0d0' }} />
          </div>

          {/* Hero */}
          <div style={{
            height: '50px', borderRadius: '6px',
            background: 'linear-gradient(135deg, #e0e0e0, #d0d0d0)',
            marginBottom: '8px',
          }} />

          {/* Text lines */}
          <div style={{ marginBottom: '8px' }}>
            <div style={{ height: '4px', background: '#e8e8e8', borderRadius: '2px', width: '100%', marginBottom: '4px' }} />
            <div style={{ height: '4px', background: '#e8e8e8', borderRadius: '2px', width: '80%', marginBottom: '4px' }} />
            <div style={{ height: '4px', background: '#efefef', borderRadius: '2px', width: '60%' }} />
          </div>

          {/* Button half off */}
          <div style={{
            width: '140px', height: '20px', borderRadius: '4px',
            background: '#e0e0e0', marginLeft: '20px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '6px', color: '#bbb' }}>Kontakt</span>
          </div>

          {/* Spacer */}
          <div style={{ height: '10px' }} />
        </div>

        {/* Home bar */}
        <div style={{
          width: '60px', height: '4px', borderRadius: '2px',
          background: '#333', margin: '4px auto 6px',
        }} />
      </div>
    </div>
  );
}
