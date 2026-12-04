import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

// Generated images cannot read CSS custom properties or the bundled woff2 fonts.
// These restate the dark-theme tokens from globals.css, and assets/fonts holds
// static Newsreader cuts made from the bundled variable font.
export const ink = { bg: '#000212', text: '#ffffff', muted: '#b3bcd6' };

const cut = (file: string) => readFile(join(process.cwd(), 'assets/fonts', file));
const displayCut = cut('newsreader-wght600-opsz72.ttf');
const smallCut = cut('newsreader-wght600-opsz24.ttf');
const taglineCut = cut('newsreader-wght400-opsz44.ttf');

export async function serifFonts() {
  return [
    { name: 'Newsreader', data: await displayCut, weight: 600 as const, style: 'normal' as const },
    { name: 'Newsreader', data: await taglineCut, weight: 400 as const, style: 'normal' as const },
  ];
}

// The "D" from the wordmark on the page background. Each cut lists its capital
// height as a share of the font size; the line box puts the baseline 0.735 down.
const BASELINE = 0.735;
const letterCuts = {
  display: { data: displayCut, capHeight: 0.715, scale: 0.78 },
  small: { data: smallCut, capHeight: 0.675, scale: 0.86 },
};

// `corner` rounds the tile for browser tabs. Home-screen icons stay square
// because the device masks them.
export async function letterMark(size: number, corner = 0) {
  const cut = letterCuts[size < 64 ? 'small' : 'display'];
  const fontSize = size * cut.scale;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: ink.bg,
          borderRadius: corner,
          color: ink.text,
          fontFamily: 'Newsreader',
          fontWeight: 600,
          fontSize,
          lineHeight: 1,
        }}
      >
        <div style={{ position: 'relative', top: fontSize * (cut.capHeight / 2 + 0.5 - BASELINE) }}>D</div>
      </div>
    ),
    {
      width: size,
      height: size,
      fonts: [{ name: 'Newsreader', data: await cut.data, weight: 600, style: 'normal' }],
    },
  );
}
