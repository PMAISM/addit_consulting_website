import { ImageResponse } from 'next/og'

export const alt = 'ADDIT Solutions | Right Talent. Right Domain. Right Time.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0D203D',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 40,
          fontFamily: 'Arial, sans-serif',
        }}
      >
        {/* Triangle logo */}
        <svg width="110" height="95" viewBox="0 0 110 95">
          <polygon points="55,0 110,95 0,95" fill="white" />
        </svg>

        {/* Company name */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <div style={{ fontSize: 80, fontWeight: 900, color: '#FFFFFF', letterSpacing: '-2px', lineHeight: 1 }}>
            ADDIT Solutions
          </div>
          <div style={{ fontSize: 22, color: '#C49A45', letterSpacing: '0.22em', textTransform: 'uppercase' }}>
            Right Talent · Right Domain · Right Time
          </div>
        </div>

        {/* URL */}
        <div style={{ fontSize: 18, color: 'rgba(255,255,255,0.40)', letterSpacing: '0.1em', marginTop: 8 }}>
          additsol.com
        </div>
      </div>
    ),
    { ...size }
  )
}
