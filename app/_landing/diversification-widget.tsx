"use client";

import { useId, useState } from "react";
import type { ClassLink } from "@/lib/site-nav";
import { formatCorrelation, formatPercent, portfolioVolatilityBps } from "@/lib/widget-maths";
import { KeyResult, LandingWidgetShell, RangeField, ResultPanel, SecondaryResult } from "./widget-parts";

// Example assets: fixed, labelled volatilities, so the visitor moves only the two
// inputs that carry the idea (WIDGETS.md §1.3, §5.13).
const VOL_A_BPS = 2000;
const VOL_B_BPS = 1000;
const TOP_BPS = 2000; // top of the chart: the riskier asset
const START_WEIGHT = 50;
const START_CORRELATION = 50;
const WEIGHTS = Array.from({ length: 101 }, (_, weight) => weight);

function volatility(weightAPercent: number, correlationHundredths: number) {
  return portfolioVolatilityBps({ weightAPercent, volABps: VOL_A_BPS, volBBps: VOL_B_BPS, correlationHundredths });
}

// Points for an SVG drawn in a 100 × 100 box: x is the share in asset A.
function linePoints(correlationHundredths: number) {
  return WEIGHTS.map((weight) => `${weight},${100 - (100 * volatility(weight, correlationHundredths)) / TOP_BPS}`).join(" ");
}

export default function DiversificationWidget({ classLink }: { classLink: ClassLink }) {
  const id = useId();
  const [weight, setWeight] = useState(START_WEIGHT);
  const [correlation, setCorrelation] = useState(START_CORRELATION);
  const mix = volatility(weight, correlation);
  const inStep = volatility(weight, 100);
  const mixText = formatPercent(mix, 1);
  const inStepText = formatPercent(inStep, 1);
  const correlationText = formatCorrelation(correlation);
  const split = `${weight}% in A, ${100 - weight}% in B`;

  return (
    <LandingWidgetShell
      titleId={`${id}-title`}
      classLink={classLink}
      title="Mixing assets that move differently lowers risk"
      description={<>Split your money between two example assets. Correlation says how closely they move: 1 in step, 0 unrelated, −1 opposite.</>}
      takeaway={<>The lower the correlation, the less the mix swings compared with its parts. Example assets: A swings {formatPercent(VOL_A_BPS, 0)} a year, B {formatPercent(VOL_B_BPS, 0)}.</>}
    >
      <div className="landing-widget-controls">
        <RangeField
          id={`${id}-weight`}
          label="Share in asset A"
          valueText={`${weight}%`}
          spokenText={split}
          min={0}
          max={100}
          step={5}
          value={weight}
          onChange={(event) => setWeight(event.currentTarget.valueAsNumber)}
        />
        <RangeField
          id={`${id}-correlation`}
          label="Correlation"
          valueText={correlationText}
          min={-100}
          max={100}
          step={10}
          value={correlation}
          onChange={(event) => setCorrelation(event.currentTarget.valueAsNumber)}
        />
      </div>

      <ResultPanel>
        <KeyResult
          label="Volatility of the mix"
          value={mixText}
          note={<>How much a year’s return typically swings, {weight}/{100 - weight}</>}
          forIds={`${id}-weight ${id}-correlation`}
        />
        <SecondaryResult label="If they moved in step" value={inStepText} note="Correlation 1: mixing removes no risk" />
      </ResultPanel>

      <figure className="landing-widget-figure">
        <figcaption className="landing-widget-legend">
          <span><span className="mix-swatch" data-series="main" aria-hidden="true" />Correlation {correlationText}</span>
          <span><span className="mix-swatch" data-series="compare" aria-hidden="true" />Correlation 1</span>
        </figcaption>
        <div
          className="mix-chart"
          role="img"
          aria-label={`Line chart of volatility against the share in asset A. At correlation ${correlationText}, ${split} has ${mixText} volatility, against ${inStepText} at correlation 1.`}
        >
          <div className="mix-y" aria-hidden="true">
            <span style={{ insetBlockStart: "0%" }}>{formatPercent(TOP_BPS, 0)}</span>
            <span style={{ insetBlockStart: "50%" }}>{formatPercent(TOP_BPS / 2, 0)}</span>
            <span style={{ insetBlockStart: "100%" }}>0%</span>
          </div>
          <div className="mix-plot">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <polyline className="mix-line" data-series="compare" points={linePoints(100)} />
              <polyline className="mix-line" data-series="main" points={linePoints(correlation)} />
            </svg>
            <span className="mix-guide" style={{ insetInlineStart: `${weight}%` }} />
            <span className="mix-marker" style={{ insetInlineStart: `${weight}%`, insetBlockStart: `${100 - (100 * mix) / TOP_BPS}%` }} />
          </div>
          <div className="landing-widget-axis mix-x" aria-hidden="true">
            <span>All in B</span>
            <span>50/50</span>
            <span>All in A</span>
          </div>
        </div>
      </figure>
    </LandingWidgetShell>
  );
}
