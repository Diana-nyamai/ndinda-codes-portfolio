import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// Image metadata
export const alt = 'Diana Ndinda — Software Engineer & Creative Developer'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

// Image generation
export default async function Image() {
  // Font loading, process.cwd() is Next.js project directory
  const geistSemiBold = await readFile(
    join(process.cwd(), 'assets/Geist-SemiBold.ttf')
  )

  const profileUrl = 'https://dianandinda.com/professional-software-engineer-portrait-minimal-ae.jpg';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'flex-start',
          background: 'linear-gradient(120deg, #f8fafc 0%, #e0e7ef 100%)',
          padding: '0',
          boxSizing: 'border-box',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <img
          src={profileUrl}
          width={630}
          height={630}
          style={{
            objectFit: 'cover',
            height: '100%',
            width: '50%',
            borderTopRightRadius: 40,
            borderBottomRightRadius: 40,
            filter: 'brightness(0.98) contrast(1.08) saturate(1.1)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
            border: 'none',
          }}
          alt="Diana Ndinda portrait"
        />
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          height: '100%',
          paddingLeft: 64,
          paddingRight: 48,
          gap: 32,
          width: '50%',
          background: 'rgba(255,255,255,0.92)',
          borderTopLeftRadius: 40,
          borderBottomLeftRadius: 40,
          boxShadow: '0 8px 32px rgba(0,0,0,0.04)',
        }}>
          <span
            style={{
              fontSize: 60,
              fontWeight: 700,
              color: '#18181b',
              fontFamily: 'Geist',
              lineHeight: 1.1,
              marginBottom: 12,
              letterSpacing: '-0.03em',
              textShadow: '0 2px 8px #fff8',
              maxWidth: 600,
            }}
          >
            Diana Ndinda
          </span>
          <span
            style={{
              fontSize: 38,
              color: '#334155',
              fontFamily: 'Geist',
              fontWeight: 400,
              lineHeight: 1.2,
              maxWidth: 520,
              marginBottom: 18,
            }}
          >
            Software Engineer & Creative Developer
          </span>
          <span
            style={{
              fontSize: 28,
              color: '#64748b',
              fontFamily: 'Geist',
              fontWeight: 400,
              lineHeight: 1.2,
              maxWidth: 480,
            }}
          >
            Portfolio & Digital Experiences
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: 'Geist',
          data: geistSemiBold,
          style: 'normal',
          weight: 600,
        },
      ],
    }
  )
}
