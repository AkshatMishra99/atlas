import { ImageResponse } from 'next/og';

import { getPortfolioContent } from '../lib/portfolio-content';

export const alt = 'Portfolio preview';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const revalidate = 3600;

const INK = {
  night: '#070b16',
  text: '#eef3ff',
  muted: '#b0bbd6',
  cyan: '#3ee6ff',
  magenta: '#ff5bdc',
  amber: '#ffb547',
  lime: '#b6ff5c',
  violet: '#a594ff',
  rest: '#34405e',
};

/** The link preview: name, role and a fragment of the network map. */
export default async function OpengraphImage(): Promise<ImageResponse> {
  const { profile, settings } = await getPortfolioContent();

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          background: INK.night,
          fontFamily: 'sans-serif',
        }}
      >
        <svg
          height="630"
          style={{ position: 'absolute', top: 0, left: 0 }}
          viewBox="0 0 1200 630"
          width="1200"
        >
          <path d="M640 -20 V190 L860 410 H1220" fill="none" stroke={INK.cyan} strokeLinecap="round" strokeWidth="14" />
          <path d="M720 650 V470 L900 290 H1220" fill="none" stroke={INK.magenta} strokeLinecap="round" strokeWidth="14" />
          <path d="M1040 -20 V640" fill="none" stroke={INK.amber} strokeLinecap="round" strokeWidth="14" />
          <path d="M600 560 H780 L980 360 V-20" fill="none" stroke={INK.violet} strokeLinecap="round" strokeWidth="14" opacity="0.85" />
          <circle cx="860" cy="410" fill={INK.night} r="22" stroke={INK.text} strokeWidth="9" />
          <circle cx="860" cy="410" fill={INK.text} r="8" />
          <circle cx="1040" cy="290" fill={INK.night} r="22" stroke={INK.text} strokeWidth="9" />
          <circle cx="1040" cy="290" fill={INK.text} r="8" />
          <circle cx="640" cy="190" fill={INK.night} r="14" stroke={INK.cyan} strokeWidth="7" />
          <circle cx="980" cy="360" fill={INK.night} r="14" stroke={INK.violet} strokeWidth="7" />
          <circle cx="1040" cy="520" fill={INK.night} r="14" stroke={INK.amber} strokeWidth="7" />
        </svg>

        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 760,
            height: '100%',
            display: 'flex',
            background: `linear-gradient(90deg, ${INK.night} 62%, rgba(7,11,22,0))`,
          }}
        />

        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 28,
            padding: '0 80px',
            width: 720,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: 999,
                border: `6px solid ${settings.openToWork ? INK.lime : INK.cyan}`,
              }}
            />
            <div style={{ display: 'flex', fontSize: 26, color: INK.muted, letterSpacing: 2 }}>
              {settings.openToWork ? 'OPEN TO NEW ROLES' : profile.location.toUpperCase()}
            </div>
          </div>
          <div style={{ display: 'flex', fontSize: 84, fontWeight: 700, lineHeight: 1, color: INK.text, letterSpacing: -3 }}>
            {profile.name}
          </div>
          <div style={{ display: 'flex', fontSize: 38, color: INK.cyan }}>{profile.title}</div>
          <div style={{ display: 'flex', fontSize: 26, lineHeight: 1.4, color: INK.muted }}>
            {profile.valueProposition.length > 140
              ? `${profile.valueProposition.slice(0, 137).trimEnd()}…`
              : profile.valueProposition}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
