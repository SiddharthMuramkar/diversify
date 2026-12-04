"use client";

import { useId, useState } from "react";
import { formatPercent, formatRupees0, presentValuePaise } from "@/lib/widget-maths";
import { KeyResult, LandingWidgetShell, RangeField, ResultPanel, type WidgetClassLink } from "./widget-parts";

// Same maths as Class 2 · Lesson 1, at a size that reads as real money.
const PAYMENT_PAISE = 1_10_00_000; // ₹1,10,000, due in one year
const START_RATE_BPS = 1000;
const RATE_MAX_BPS = 3000;
const RATE_STEP_BPS = 100;

export default function PresentValueWidget({ classLink }: { classLink: WidgetClassLink }) {
  const id = useId();
  const [rateBps, setRateBps] = useState(START_RATE_BPS);
  const todayPaise = presentValuePaise(PAYMENT_PAISE, rateBps);
  const payment = formatRupees0(PAYMENT_PAISE / 100);
  const today = formatRupees0(todayPaise / 100);
  const rate = formatPercent(rateBps, 0);

  return (
    <LandingWidgetShell
      titleId={`${id}-title`}
      classLink={classLink}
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

      <div className="landing-widget-figure pv-chart">
        <div className="pv-row">
          <span className="pv-row-label">Today</span>
          <span className="pv-track"><span className="pv-bar" data-series="main" style={{ inlineSize: `${(100 * todayPaise) / PAYMENT_PAISE}%` }} /></span>
          <span className="pv-row-value">{today}</span>
        </div>
        <div className="pv-row">
          <span className="pv-row-label">In 1 year</span>
          <span className="pv-track"><span className="pv-bar" style={{ inlineSize: "100%" }} /></span>
          <span className="pv-row-value">{payment}</span>
        </div>
      </div>
    </LandingWidgetShell>
  );
}
