import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { BRAND_MARK } from '@/lib/brand-mark';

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

export function BarsTile({ size, rounded = true }: { size: number; rounded?: boolean }) {
  const { grid, tile, bars, tileCorner, barWidth, barGap, barInset, barHeights, barCorner } = BRAND_MARK;
  const unit = size / grid;

  return (
    <div
      style={{
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        gap: barGap * unit,
        paddingBottom: barInset * unit,
        background: tile,
        borderRadius: rounded ? tileCorner * unit : 0,
      }}
    >
      {barHeights.map((height) => (
        <div
          key={height}
          style={{
            width: barWidth * unit,
            height: height * unit,
            background: bars,
            borderTopLeftRadius: barCorner * unit,
            borderTopRightRadius: barCorner * unit,
          }}
        />
      ))}
    </div>
  );
}

export function barsMark(size: number, rounded = false) {
  return new ImageResponse(<BarsTile size={size} rounded={rounded} />, { width: size, height: size });
}
