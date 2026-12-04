"use client";

import { defineCatalog, type Spec } from "@json-render/core";
import { defineRegistry, JSONUIProvider, Renderer } from "@json-render/react";
import { schema } from "@json-render/react/schema";
import { createContext, useContext, useId, useState } from "react";
import { z } from "zod";
import {
  BASELINE_RATE_BPS,
  FUTURE_CASH_FLOW_PAISE,
  RATE_MAX_BPS,
  RATE_STEP_BPS,
  formatRate,
  formatRupees,
  presentValuePaise,
  rateSchema,
} from "../lib/lesson";
import type { ClassLink } from "../lib/site-nav";
import WidgetShell, { WidgetClass } from "./widget-shell";

export const comparisonSchema = z.object({
  baselineRateBps: z.literal(BASELINE_RATE_BPS),
  rateBps: rateSchema,
  highlight: z.literal("futureCashFlow"),
});

export type Comparison = z.infer<typeof comparisonSchema>;

type WorkspaceControls = {
  classLink: ClassLink;
  rateBps: number;
  changeRate: (rateBps: number) => void;
  closeComparison: () => void;
};

const WidgetControls = createContext<WorkspaceControls | null>(null);

const catalog = defineCatalog(schema, {
  components: {
    PresentValueExperiment: {
      props: z.object({}),
      description: "Explore how a discount rate changes one payment’s present value.",
    },
    PresentValueComparison: {
      props: comparisonSchema,
      description: "Compare the starting rate and the rate captured when the learner asked.",
    },
  },
  actions: {},
});

const { registry } = defineRegistry(catalog, {
  components: {
    PresentValueExperiment: Experiment,
    PresentValueComparison: ({ props }) => <ComparisonWidget comparison={props} />,
  },
});

function useWidgetControls() {
  const controls = useContext(WidgetControls);
  if (!controls) throw new Error("Workspace controls are unavailable.");
  return controls;
}

const experimentSpec: Spec = {
  root: "experiment",
  elements: { experiment: { type: "PresentValueExperiment", props: {}, children: [] } },
};

export default function LessonWidgets({
  comparison,
  ...controls
}: WorkspaceControls & { comparison?: Comparison }) {
  const comparisonSpec: Spec | undefined = comparison && {
    root: "comparison",
    elements: { comparison: { type: "PresentValueComparison", props: comparison, children: [] } },
  };

  return (
    <WidgetControls.Provider value={controls}>
      <JSONUIProvider registry={registry}>
        <div className="widget-stack">
          <Renderer spec={experimentSpec} registry={registry} />
          {comparisonSpec && <Renderer spec={comparisonSpec} registry={registry} />}
        </div>
      </JSONUIProvider>
    </WidgetControls.Provider>
  );
}

function Experiment() {
  const { classLink, rateBps, changeRate } = useWidgetControls();
  const id = useId();
  const [rateDraft, setRateDraft] = useState<string | null>(null);
  const [invalid, setInvalid] = useState(false);
  const presentPaise = presentValuePaise(FUTURE_CASH_FLOW_PAISE, rateBps);
  const baselinePaise = presentValuePaise(FUTURE_CASH_FLOW_PAISE, BASELINE_RATE_BPS);
  const payment = formatRupees(FUTURE_CASH_FLOW_PAISE);
  const rate = formatRate(rateBps);
  const presentValue = formatRupees(presentPaise);

  function updateRate(nextRate: number) {
    setRateDraft(null);
    setInvalid(false);
    changeRate(nextRate);
  }

  function typeRate(text: string) {
    setRateDraft(text);
    const match = /^(?:\d+|\d*\.\d{1,2})$/.test(text);
    const next = match ? rateSchema.safeParse(Math.round(Number(text) * 100)) : null;
    setInvalid(!next?.success);
    if (next?.success) changeRate(next.data);
  }

  return (
    <WidgetShell aria-labelledby={`${id}-title`}>
      <header className="widget-header">
        <WidgetClass classLink={classLink} />
        <h3 id={`${id}-title`}>What is {payment} worth today?</h3>
        <p>You receive {payment} in one year. Change the annual discount rate to see what that payment is worth today.</p>
      </header>

      <div className="rate-fields">
        <div className="range-field">
          <label className="field-label range-label" htmlFor={`${id}-range`}>
            Discount rate <span className="rate-number" aria-hidden="true">{rate}</span>
          </label>
          <input
            id={`${id}-range`}
            type="range"
            min={0}
            max={RATE_MAX_BPS}
            step={RATE_STEP_BPS}
            value={rateBps}
            aria-valuetext={rate}
            onChange={(event) => updateRate(event.currentTarget.valueAsNumber)}
          />
        </div>
        <div>
          <label className="field-label" htmlFor={`${id}-rate`}>Exact rate (%)</label>
          <input
            className="text-input"
            id={`${id}-rate`}
            inputMode="decimal"
            value={rateDraft ?? String(rateBps / 100)}
            onChange={(event) => typeRate(event.currentTarget.value)}
            onBlur={() => { if (!invalid) setRateDraft(null); }}
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? `${id}-error` : undefined}
          />
        </div>
        {invalid && <p id={`${id}-error`} className="field-error" role="status">Enter 0 to 40 in steps of 0.25.</p>}
      </div>

      <div className="value-panel">
        <div>
          <p className="field-label">Present value today</p>
          <p className="key-number" data-testid="present-value">{presentValue}</p>
          <ValueDelta from={baselinePaise} to={presentPaise} suffix={`from the ${formatRate(BASELINE_RATE_BPS)} starting rate`} />
        </div>
        <div>
          <p className="field-label">Payment in one year</p>
          <p className="value-secondary">{payment}</p>
          <p className="field-label">Fixed in this example</p>
        </div>
      </div>

      <figure className="cash-timeline">
        <div className="timeline-chart" aria-hidden="true">
          <div className="timeline-row">
            <span>Today</span>
            <div className="timeline-bar"><span style={{ width: `${100 * presentPaise / FUTURE_CASH_FLOW_PAISE}%` }} /></div>
            <strong>{presentValue}</strong>
          </div>
          <div className="timeline-row">
            <span>In 1 year</span>
            <div className="timeline-bar"><span style={{ width: "100%" }} /></div>
            <strong>{payment}</strong>
          </div>
        </div>
        <figcaption>{presentValue} today is equivalent to {payment} in one year at {rate}.</figcaption>
      </figure>

      <div className="widget-actions">
        <button type="button" className="button quiet" onClick={() => updateRate(BASELINE_RATE_BPS)}>Reset to {formatRate(BASELINE_RATE_BPS)}</button>
      </div>
    </WidgetShell>
  );
}

function ValueDelta({ from, to, suffix }: { from: number; to: number; suffix: string }) {
  const change = to - from;
  if (change === 0) return <p className="delta">No change {suffix}</p>;

  return (
    <p className="delta" data-direction={change < 0 ? "loss" : "gain"}>
      {change < 0 ? "−" : "+"}{formatRupees(Math.abs(change))} {suffix}
    </p>
  );
}

function ComparisonWidget({ comparison }: { comparison: Comparison }) {
  const { closeComparison } = useWidgetControls();
  const id = useId();
  const payment = formatRupees(FUTURE_CASH_FLOW_PAISE);
  const before = presentValuePaise(FUTURE_CASH_FLOW_PAISE, comparison.baselineRateBps);
  const after = presentValuePaise(FUTURE_CASH_FLOW_PAISE, comparison.rateBps);

  return (
    <WidgetShell className="comparison-widget" id="comparison" aria-labelledby={`${id}-title`}>
      <header className="widget-header with-action">
        <div>
          <p className="eyebrow">Your question</p>
          <h3 id={`${id}-title`}>Compare discount rates</h3>
          <p>Present value in the scenarios captured for your question.</p>
        </div>
        <button className="button" type="button" onClick={closeComparison}>Close comparison</button>
      </header>
      <table className="comparison-table">
        <caption className="visually-hidden">Starting and captured scenarios</caption>
        <thead>
          <tr>
            <th scope="col">Scenario</th>
            <th scope="col">Starting</th>
            <th scope="col">When you asked</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Discount rate</th>
            <td>{formatRate(comparison.baselineRateBps)}</td>
            <td>{formatRate(comparison.rateBps)}</td>
          </tr>
          <tr className="comparison-result">
            <th scope="row">Present value today</th>
            <td>{formatRupees(before)}</td>
            <td>{formatRupees(after)}</td>
          </tr>
          <tr className="comparison-fixed">
            <th scope="row">Payment in one year <span>Unchanged</span></th>
            <td>{payment}</td>
            <td>{payment}</td>
          </tr>
        </tbody>
      </table>
      <ValueDelta from={before} to={after} suffix="in present value" />
    </WidgetShell>
  );
}
