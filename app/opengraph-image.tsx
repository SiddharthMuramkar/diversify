import { ImageResponse } from 'next/og';
import { BRAND_NAME, BRAND_TAGLINE } from '@/lib/brand';
import { ink, serifFonts } from './brand-image';

export const alt = `${BRAND_NAME}. ${BRAND_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// One sentence per line, so the tagline survives a square crop.
const taglineLines = BRAND_TAGLINE.split(/(?<=\.)\s+/);

export default async function OpenGraphImage() {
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
          background: ink.bg,
          fontFamily: 'Newsreader',
        }}
      >
        <div style={{ color: ink.text, fontSize: 152, fontWeight: 600, lineHeight: 1, letterSpacing: '-0.01em' }}>{BRAND_NAME}</div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginTop: 44,
            color: ink.muted,
            fontSize: 46,
            fontWeight: 400,
            lineHeight: 1.3,
          }}
        >
          {taglineLines.map((line) => <div key={line}>{line}</div>)}
        </div>
      </div>
    ),
    { ...size, fonts: await serifFonts() },
  );
}
