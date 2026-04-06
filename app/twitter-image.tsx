import { ImageResponse } from 'next/og'

// Image metadata
export const alt = 'Diana Ndinda — Software Engineer & Creative Developer'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

// Image generation
export default async function Image() {
  // Construct the image URL - works for both local and production
  // In production, this will be the actual domain; in dev, it will be localhost
  // Using the same profile image as in the about section
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
  const profileUrl = `${baseUrl}/profile.jpeg`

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
          background: 'linear-gradient(120deg, #fafaf9 0%, #e8e8e6 100%)',
          padding: '0',
          boxSizing: 'border-box',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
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
          }}
        >
          <span
            style={{
              fontSize: 60,
              fontWeight: 700,
              color: '#18181b',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              lineHeight: 1.1,
              marginBottom: 12,
              letterSpacing: '-0.03em',
              textShadow: '0 2px 8px rgba(255,255,255,0.5)',
              maxWidth: 600,
            }}
          >
            Diana Ndinda
          </span>
          <span
            style={{
              fontSize: 38,
              color: '#334155',
              fontFamily: 'system-ui, -apple-system, sans-serif',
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
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontWeight: 400,
              lineHeight: 1.2,
              maxWidth: 480,
            }}
          >
            Portfolio & Digital Experiences
          </span>
        </div>
        <img
          src={profileUrl}
          width={630}
          height={630}
          style={{
            objectFit: 'cover',
            height: '100%',
            width: '50%',
            filter: 'brightness(0.98) contrast(1.08) saturate(1.1)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.10)',
            border: 'none',
          }}
          alt="Diana Ndinda portrait"
        />
      </div>
    ),
    {
      ...size,
    }
  )
}
