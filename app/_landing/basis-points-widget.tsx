"use client";

import { useId, useState } from "react";
import type { TopicLink } from "@/lib/site-nav";
import { bpsToPercent, formatPercent, formatRupees0, interestForBps, percentToBps } from "@/lib/widget-maths";
import { KeyResult, LandingWidgetShell, RangeField, ResultPanel, SecondaryResult } from "./widget-parts";

const LOAN_RUPEES = 50_00_000;
const START_BPS = 25;
const MAX_BPS = 100;
const SQUARES = Array.from({ length: MAX_BPS }, (_, index) => index);

export default function BasisPointsWidget({ topicLink }: { topicLink: TopicLink }) {
  const id = useId();
  const [bps, setBps] = useState(START_BPS);
  // The percent field keeps what the visitor typed while it is invalid, and the
  // last valid change stays on screen until they fix it.
  const [percentDraft, setPercentDraft] = useState<string | null>(null);
  const [invalid, setInvalid] = useState(false);
  const percent = formatPercent(bps, 2);
  const loan = formatRupees0(LOAN_RUPEES);
  const interest = formatRupees0(interestForBps(LOAN_RUPEES, bps));
  const bpsText = `${bps} ${bps === 1 ? "basis point" : "basis points"}`;

  function slide(next: number) {
    setPercentDraft(null);
    setInvalid(false);
    setBps(next);
  }

  function typePercent(text: string) {
    setPercentDraft(text);
    const wellFormed = /^(?:\d+|\d*\.\d{1,2})$/.test(text.trim());
    const next = wellFormed ? percentToBps(Number(text)) : NaN;
    const valid = Number.isInteger(next) && next >= 0 && next <= MAX_BPS;
    setInvalid(!valid);
    if (valid) setBps(next);
  }

  return (
    <LandingWidgetShell
      titleId={`${id}-title`}
      topicLink={topicLink}
      title="A basis point is a hundredth of a percent"
      description={<>Rate changes are quoted in basis points, or bps. Move the change, or type it in percent, and see what it costs on a loan.</>}
      takeaway={<>{bpsText} is {percent} of the loan each year: {interest} on {loan}. Example home loan, one year of interest on the full amount, before any repayment.</>}
    >
      <div className="landing-widget-controls bps-controls">
        <RangeField
          id={`${id}-bps`}
          label="Rate change"
          valueText={`${bps} bps`}
          spokenText={bpsText}
          min={0}
          max={MAX_BPS}
          step={1}
          value={bps}
          onChange={(event) => slide(event.currentTarget.valueAsNumber)}
        />
        <div className="landing-widget-field">
          <label className="landing-widget-label" htmlFor={`${id}-percent`}>The same in percent</label>
          <input
            className="landing-widget-input"
            id={`${id}-percent`}
            inputMode="decimal"
            autoComplete="off"
            value={percentDraft ?? String(bpsToPercent(bps))}
            onChange={(event) => typePercent(event.currentTarget.value)}
            onBlur={() => { if (!invalid) setPercentDraft(null); }}
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? `${id}-error` : undefined}
          />
        </div>
        {invalid && <p id={`${id}-error`} className="landing-widget-error" role="status">Enter 0 to 1, with up to two decimals.</p>}
      </div>

      <ResultPanel>
        <KeyResult label={`${bps} bps is`} value={percent} note="Divide basis points by 100 to get percent" forIds={`${id}-bps ${id}-percent`} />
        <SecondaryResult label={`On a ${loan} loan`} value={interest} note="Extra interest in the first year" />
      </ResultPanel>

      <figure className="landing-widget-figure bps-figure">
        <div className="bps-grid" role="img" aria-label={`${bps} of 100 squares filled. Each square is 1 basis point.`}>
          {SQUARES.map((square) => <span key={square} className="bps-square" data-filled={square < bps || undefined} />)}
        </div>
        <figcaption className="landing-widget-caption">Each square is 1 basis point. All 100 make 1%.</figcaption>
      </figure>
    </LandingWidgetShell>
  );
}
