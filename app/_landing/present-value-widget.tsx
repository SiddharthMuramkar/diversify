"use client";

import { useId, useState } from "react";
import type { TopicLink } from "@/lib/site-nav";
import { formatPercent, formatRupees0, presentValuePaise } from "@/lib/widget-maths";
import { KeyResult, LandingWidgetShell, RangeField, ResultPanel } from "./widget-parts";

// Same maths as Topic 2 · Lesson 1, at a size that reads as real money.
const PAYMENT_PAISE = 1_10_00_000; // ₹1,10,000, due in one year
const START_RATE_BPS = 1000;
const RATE_MAX_BPS = 3000;
const RATE_STEP_BPS = 100;

export default function PresentValueWidget({ topicLink }: { topicLink: TopicLink }) {
  const id = useId();
  const [rateBps, setRateBps] = useState(START_RATE_BPS);
  const todayPaise = presentValuePaise(PAYMENT_PAISE, rateBps);
  const payment = formatRupees0(PAYMENT_PAISE / 100);
  const today = formatRupees0(todayPaise / 100);
  const rate = formatPercent(rateBps, 0);

  return (
    <LandingWidgetShell
      titleId={`${id}-title`}
      topicLink={topicLink}
      title="A higher rate makes future money worth less"
      description={<>Someone promises you {payment} in one year. Move the discount rate to see what that promise is worth today.</>}
      takeaway={<>At {rate}, {today} invested today grows to {payment} in a year, so that is what the promise is worth now. Example payment, due in exactly one year.</>}
    >
      <div className="landing-widget-controls">
        <RangeField
          id={`${id}-rate`}
          label="Discount rate"
          valueText={rate}
          spokenText={`${rate} a year`}
          min={0}
          max={RATE_MAX_BPS}
          step={RATE_STEP_BPS}
          value={rateBps}
          onChange={(event) => setRateBps(event.currentTarget.valueAsNumber)}
        />
      </div>

      <ResultPanel>
        <KeyResult label="Worth today" value={today} note={<>The {payment} payment never changes</>} forIds={`${id}-rate`} />
      </ResultPanel>

      <figure className="landing-widget-figure pv-chart">
        <figcaption className="landing-widget-chart-head">
          <span>The same promise, now and when it is paid</span>
          <span>Top of chart: {payment}</span>
        </figcaption>
        <div className="pv-plot" role="img" aria-label={`Bar chart: at ${rate} a year, ${payment} in one year is worth ${today} today.`}>
          <span className="pv-cell">
            <span className="pv-bar" data-series="main" style={{ blockSize: `${(100 * todayPaise) / PAYMENT_PAISE}%` }} />
          </span>
          <span className="pv-cell">
            <span className="pv-bar" style={{ blockSize: "100%" }} />
          </span>
          <span className="pv-label">Today <strong>{today}</strong></span>
          <span className="pv-label">In 1 year <strong>{payment}</strong></span>
        </div>
      </figure>
    </LandingWidgetShell>
  );
}
