"use client";

import { useId, useState } from "react";
import type { ClassLink } from "@/lib/site-nav";
import { compoundGrowth, formatPercent, formatRupees0, growthOnGrowth } from "@/lib/widget-maths";
import { KeyResult, LandingWidgetShell, RangeField, ResultPanel } from "./widget-parts";

const PRINCIPAL_RUPEES = 1_00_000;
const START_RATE_BPS = 800;
const START_YEARS = 10;

export default function CompoundGrowthWidget({ classLink }: { classLink: ClassLink }) {
  const id = useId();
  const [rateBps, setRateBps] = useState(START_RATE_BPS);
  const [years, setYears] = useState(START_YEARS);
  const amount = compoundGrowth(PRINCIPAL_RUPEES, rateBps, years);
  const principal = formatRupees0(PRINCIPAL_RUPEES);
  const final = formatRupees0(amount);
  const rate = formatPercent(rateBps, 0);
  const yearsText = `${years} ${years === 1 ? "year" : "years"}`;
  // One bar for today and one for the end of each year, scaled to the last.
  const bars = Array.from({ length: years + 1 }, (_, year) => compoundGrowth(PRINCIPAL_RUPEES, rateBps, year));

  return (
    <LandingWidgetShell
      titleId={`${id}-title`}
      classLink={classLink}
      title="Growth earns growth, and it snowballs"
      description={<>Put {principal} away and let it grow. Each year’s growth is added to the pot, so the next year grows on a bigger amount.</>}
      takeaway={<>{formatRupees0(growthOnGrowth(PRINCIPAL_RUPEES, rateBps, years))} of the growth is growth on earlier growth, and that share rises the longer you wait. Example amount, growth added once a year, before tax and fees.</>}
    >
      <div className="landing-widget-controls">
        <RangeField
          id={`${id}-rate`}
          label="Yearly growth"
          valueText={rate}
          spokenText={`${rate} a year`}
          min={0}
          max={1500}
          step={100}
          value={rateBps}
          onChange={(event) => setRateBps(event.currentTarget.valueAsNumber)}
        />
        <RangeField
          id={`${id}-years`}
          label="Years"
          valueText={String(years)}
          spokenText={yearsText}
          min={1}
          max={30}
          step={1}
          value={years}
          onChange={(event) => setYears(event.currentTarget.valueAsNumber)}
        />
      </div>

      <ResultPanel>
        <KeyResult
          label={`After ${yearsText}`}
          value={final}
          note={<>{formatRupees0(amount - PRINCIPAL_RUPEES)} of it is growth</>}
          forIds={`${id}-rate ${id}-years`}
        />
      </ResultPanel>

      <figure className="landing-widget-figure">
        <figcaption className="landing-widget-chart-head">
          <span>Value at the end of each year</span>
          <span>Top of chart: {final}</span>
        </figcaption>
        <div className="growth-bars" role="img" aria-label={`Bar chart: ${principal} today grows to ${final} after ${yearsText} at ${rate} a year.`}>
          {bars.map((value, year) => (
            <span key={year} className="growth-bar" data-series={year === years ? "main" : undefined} style={{ blockSize: `${(100 * value) / amount}%` }} />
          ))}
        </div>
        <div className="landing-widget-axis" aria-hidden="true">
          <span>Today</span>
          <span>Year {years}</span>
        </div>
      </figure>
    </LandingWidgetShell>
  );
}
