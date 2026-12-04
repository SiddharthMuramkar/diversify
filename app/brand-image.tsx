import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

// Generated images cannot read CSS custom properties or the bundled woff2 fonts.
// These restate the dark-theme tokens from globals.css, and assets/fonts holds
// static Newsreader cuts made from the bundled variable font.
export const ink = { bg: '#000212', text: '#ffffff', muted: '#b3bcd6' };

// The image routes are prerendered at build time, so each cut is read then.
async function serifCut(file: string, weight: 400 | 600) {
  const data = await readFile(join(process.cwd(), 'assets/fonts', file));
  return { name: 'Newsreader', data, weight, style: 'normal' as const };
}

export function serifFonts() {
  return Promise.all([
    serifCut('newsreader-wght600-opsz72.ttf', 600),
    serifCut('newsreader-wght400-opsz44.ttf', 400),
  ]);
}

// The "D" from the wordmark on the page background. Each cut lists its capital
// height as a share of the font size; the line box puts the baseline 0.735 down.
const BASELINE = 0.735;
const letterCuts = {
  display: { file: 'newsreader-wght600-opsz72.ttf', capHeight: 0.715, scale: 0.78 },
  small: { file: 'newsreader-wght600-opsz24.ttf', capHeight: 0.675, scale: 0.86 },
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
    { width: size, height: size, fonts: [await serifCut(cut.file, 600)] },
  );
}
