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

// The mark: four bars rising left to right, on the brand blue. It is drawn on a
// 32-unit grid and scaled to the requested size, so the tab icon lands on whole
// pixels. The bars keep the top corners of the chart bars (§5.9).
const markBlue = '#22396F';
const GRID = 32;
const bar = { width: 4, gap: 2, inset: 5, heights: [7, 12, 17, 22], corner: 1 };

// `corner` rounds the tile for browser tabs. Home-screen icons stay square
// because the device masks them.
export function barsMark(size: number, corner = 0) {
  const unit = size / GRID;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: bar.gap * unit,
          paddingBottom: bar.inset * unit,
          background: markBlue,
          borderRadius: corner,
        }}
      >
        {bar.heights.map((height) => (
          <div
            key={height}
            style={{
              width: bar.width * unit,
              height: height * unit,
              background: ink.text,
              borderTopLeftRadius: bar.corner * unit,
              borderTopRightRadius: bar.corner * unit,
            }}
          />
        ))}
      </div>
    ),
    { width: size, height: size },
  );
}
