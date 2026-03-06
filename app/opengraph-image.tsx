import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'L9 AI Studios — AI asistenti pro váš business';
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
              background: 'linear-gradient(135deg, #0077FF, #00AAFF)',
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
            color: '#0077FF',
          }}
        >
          AI asistenti pro váš business
        </span>
      </div>
    ),
    { ...size },
  );
}
