import { BRAND_MARK } from '@/lib/brand-mark';

export default function BrandMark() {
  const { grid, tile, bars, tileCorner, barWidth, barGap, barInset, barHeights, barCorner } = BRAND_MARK;
  const bottom = grid - barInset;
  const totalWidth = barHeights.length * (barWidth + barGap) - barGap;
  const left = (grid - totalWidth) / 2;

  return (
    <svg className="brand-mark" viewBox={`0 0 ${grid} ${grid}`} aria-hidden="true" focusable="false">
      <rect width={grid} height={grid} rx={tileCorner} fill={tile} />
      {barHeights.map((height, index) => {
        const x = left + index * (barWidth + barGap);
        const y = bottom - height;
        const right = x + barWidth;
        return (
          <path
            key={height}
            fill={bars}
            d={`M ${x} ${bottom} V ${y + barCorner} A ${barCorner} ${barCorner} 0 0 1 ${x + barCorner} ${y} H ${right - barCorner} A ${barCorner} ${barCorner} 0 0 1 ${right} ${y + barCorner} V ${bottom} Z`}
          />
        );
      })}
    </svg>
  );
}
