import { ImageResponse } from 'next/og';
import { siteMetadata } from '@/content';

export const alt = `${siteMetadata.ogTitle} — ${siteMetadata.ogSubtitle}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#091122',
        color: '#f8fafc',
        padding: '64px 72px',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <div
          style={{
            width: '14px',
            height: '14px',
            borderRadius: '999px',
            backgroundColor: '#34d399',
          }}
        />
        <span
          style={{
            fontSize: '22px',
            letterSpacing: '0.16em',
            color: '#67e8f9',
            textTransform: 'uppercase',
          }}
        >
          {siteMetadata.ogBadge}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ fontSize: '78px', fontWeight: 700, letterSpacing: '-0.02em' }}>
          {siteMetadata.ogTitle}
        </div>
        <div style={{ fontSize: '34px', color: '#cbd5e1' }}>{siteMetadata.ogSubtitle}</div>
      </div>

      {/* Four-Chapter visual arc bar */}
      <div style={{ display: 'flex', gap: '16px', width: '100%' }}>
        <div
          style={{
            flex: 1,
            height: '14px',
            borderRadius: '999px',
            backgroundColor: '#faf9f6',
          }}
        />
        <div
          style={{
            flex: 1,
            height: '14px',
            borderRadius: '999px',
            backgroundColor: '#22d3ee',
          }}
        />
        <div
          style={{
            flex: 1,
            height: '14px',
            borderRadius: '999px',
            backgroundColor: '#e879f9',
          }}
        />
        <div
          style={{
            flex: 1,
            height: '14px',
            borderRadius: '999px',
            backgroundColor: '#fef08a',
          }}
        />
      </div>
    </div>,
    {
      ...size,
    },
  );
}
