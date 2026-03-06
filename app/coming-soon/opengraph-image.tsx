import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Profesionální weby pro firmy — L9 AI Studios';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0A0A0A',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '24px',
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #FF6B00, #FF8C33)',
            }}
          />
          <span
            style={{
              fontSize: '48px',
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '-1px',
            }}
          >
            L9 AI STUDIOS
          </span>
        </div>
        <span
          style={{
            fontSize: '28px',
            fontWeight: 500,
            color: '#FF6B00',
          }}
        >
          Tvorba webů na míru
        </span>
      </div>
    ),
    { ...size },
  );
}
