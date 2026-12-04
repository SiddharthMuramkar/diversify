"use client";

import { defineCatalog, type Spec } from "@json-render/core";
import { defineRegistry, JSONUIProvider, Renderer } from "@json-render/react";
import { schema } from "@json-render/react/schema";
import { createContext, useContext, useId, useState, type ReactNode } from "react";
import { accountsAt, financedOven, recordCafeSale, statementEffects } from "@/lib/accounting/widget-maths";
import { balanceWidget, eventWidget, saleWidget, statements, timelineWidget,
  type BalanceWidget, type EngineWidget, type EventWidget, type SaleWidget, type TimelineWidget, type WidgetInputs,
} from "@/lib/lesson-engine";
import { formatRupees } from "@/lib/lesson";
import type { TopicLink } from "@/lib/site-nav";
import WidgetShell, { WidgetTopic } from "./widget-shell";

const rupees = (value: number) => formatRupees(value * 100);
const signedRupees = (value: number) => value > 0 ? `+${rupees(value)}` : rupees(value);
const displayDate = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const dateLabel = (date: string) => displayDate.format(new Date(date));
const percent = (value: number) => `${value}%`;

type Controls = { inputs: WidgetInputs; onChange: (inputs: WidgetInputs) => void; disabled: boolean };
const WidgetControls = createContext<Controls | null>(null);

function useControls() {
  const value = useContext(WidgetControls);
  if (!value) throw new Error("Widget controls are unavailable.");
  return value;
}

const catalog = defineCatalog(schema, {
  components: {
    AccountsTimeline: { props: timelineWidget, description: "View the bakery’s recorded events and totals on a date." },
    BalanceStack: { props: balanceWidget, description: "See how a loan and the owner’s contribution fund a fixed asset." },
    EventSorter: { props: eventWidget, description: "See the statements affected by a transaction." },
    CafeSale: { props: saleWidget, description: "Change a sale and see the corresponding profit, cash and receivable." },
  },
  actions: {},
});

const { registry } = defineRegistry(catalog, {
  components: {
    AccountsTimeline: ({ props }) => <AccountsTimeline widget={props} />,
    BalanceStack: ({ props }) => <BalanceStack widget={props} />,
    EventSorter: ({ props }) => <EventSorter widget={props} />,
    CafeSale: ({ props }) => <CafeSale widget={props} />,
  },
});

const widgetKind = {
  timeline: "AccountsTimeline",
  "balance-stack": "BalanceStack",
  "event-sorter": "EventSorter",
  "statement-table": "CafeSale",
} satisfies Record<EngineWidget["kind"], string>;

export default function EngineWidgetView({ widget, topicLink, ...controls }: Controls & { widget: EngineWidget; topicLink: TopicLink }) {
  const id = useId();
  const spec: Spec = {
    root: "widget",
    elements: { widget: { type: widgetKind[widget.kind], props: widget, children: [] } },
  };

  return (
    <WidgetShell aria-labelledby={id}>
      <header className="widget-header">
        <div className="widget-header-row"><WidgetTopic topicLink={topicLink} /></div>
        <h3 id={id}>{widget.title}</h3>
        <p>{widget.setup}</p>
      </header>
      <WidgetControls.Provider value={controls}>
        <JSONUIProvider registry={registry}><Renderer spec={spec} registry={registry} /></JSONUIProvider>
      </WidgetControls.Provider>
    </WidgetShell>
  );
}

function WidgetResult({ label, result, children, explanation }: {
  label: string; result: ReactNode; children: ReactNode; explanation: ReactNode;
}) {
  return (
    <div className="accounting-result present-value-visual">
      <div className="accounting-visual">
        <div>
          <p className="field-label">{label}</p>
          <output className="key-number">{result}</output>
        </div>
        {children}
      </div>
      <div className="present-value-explanation">{explanation}</div>
    </div>
  );
}

function ExactRange({ label, exactLabel, range, value, onChange, format, disabled }: {
  label: string;
  exactLabel: string;
  range: { min: number; max: number; step: number };
  value: number;
  onChange: (value: number) => void;
  format: (value: number) => string;
  disabled: boolean;
}) {
  const id = useId();
  const [draft, setDraft] = useState<{ base: number; text: string; invalid: boolean } | null>(null);
  const shown = draft?.base === value ? draft : null;
  const { min, max, step } = range;

  return (
    <div className="rate-fields accounting-controls">
      <div className="range-field">
        <div className="accounting-control-label field-label">
          <label htmlFor={id}>{label}</label><span aria-hidden="true">{format(value)}</span>
        </div>
        <input type="range" id={id} min={min} max={max} step={step} value={value} aria-valuetext={format(value)} disabled={disabled}
          onChange={(event) => {
            setDraft(null);
            onChange(event.currentTarget.valueAsNumber);
          }} />
      </div>
      <div>
        <label className="field-label" htmlFor={`${id}-exact`}>{exactLabel}</label>
        <input type="number" id={`${id}-exact`} min={min} max={max} step={step} className="text-input" inputMode="numeric"
          disabled={disabled} value={shown?.text ?? value} aria-invalid={shown?.invalid || undefined}
          aria-describedby={shown?.invalid ? `${id}-error` : undefined}
          onChange={(event) => {
            const input = event.currentTarget;
            const next = input.valueAsNumber;
            const valid = input.validity.valid && Number.isFinite(next);
            setDraft({ base: valid ? next : value, text: input.value, invalid: !valid });
            if (valid) onChange(next);
          }} />
      </div>
      {shown?.invalid && <p id={`${id}-error`} className="field-error">
        Enter {format(range.min)} to {format(range.max)} in increments of {format(range.step)}.
      </p>}
    </div>
  );
}

function AccountsTimeline({ widget }: { widget: TimelineWidget }) {
  const { inputs, onChange, disabled } = useControls();
  const id = useId();
  const cursor = Number(inputs.date);
  const dates = [widget.openingDate, ...widget.events.map(({ date }) => date)];
  const date = dates[cursor];
  const recorded = widget.events.slice(0, cursor);
  const lastEvent = recorded.at(-1);
  const { cash, sales } = accountsAt(widget.openingCash, widget.events, cursor);
  let balance = widget.openingCash;
  let highestCash = balance;
  for (const event of widget.events) {
    balance += event.cash;
    highestCash = Math.max(highestCash, balance);
  }

  return (
    <>
      <div className="rate-fields accounting-controls">
        <div className="range-field">
          <div className="accounting-control-label field-label">
            <label htmlFor={id}>Accounts as of</label><span aria-hidden="true">{dateLabel(date)}</span>
          </div>
          <input type="range" id={id} min={0} max={dates.length - 1} step={1} value={cursor}
            aria-valuetext={dateLabel(date)} disabled={disabled} onChange={(event) => onChange({ date: event.currentTarget.valueAsNumber })} />
        </div>
        <div>
          <label className="field-label" htmlFor={`${id}-date`}>Choose a date</label>
          <select className="text-input" id={`${id}-date`} value={cursor} disabled={disabled}
            onChange={(event) => onChange({ date: Number(event.currentTarget.value) })}>
            {dates.map((value, index) => <option key={value} value={index}>{dateLabel(value)}</option>)}
          </select>
        </div>
      </div>
      <WidgetResult label="Sales recorded to date" result={rupees(sales)}
        explanation={<p>
          {lastEvent ? `By ${dateLabel(date)}, the books include ${recorded.length} dated ${recorded.length === 1 ? "entry" : "entries"}. ` : "The year opens with cash from before this year. "}
          Opening cash stays at {rupees(widget.openingCash)}. Later events enter the totals only when the date reaches them.
        </p>}>
        <dl className="accounting-rows">
          <div data-tone="reference">
            <dt>Opening cash</dt><dd>{rupees(widget.openingCash)}</dd>
            <span className="accounting-cash-track" aria-hidden="true"><span style={{ width: percent(100 * widget.openingCash / highestCash) }} /></span>
          </div>
          <div data-tone="primary">
            <dt>Cash on this date</dt><dd>{rupees(cash)}</dd>
            <span className="accounting-cash-track" aria-hidden="true"><span style={{ width: percent(100 * cash / highestCash) }} /></span>
          </div>
        </dl>
        {lastEvent && (
          <div className="accounting-event">
            <p className="field-label">Latest recorded entry · <time dateTime={lastEvent.date}>{dateLabel(lastEvent.date)}</time></p>
            <p>{lastEvent.label}</p>
            <p data-tone={lastEvent.cash < 0 ? "loss" : lastEvent.cash > 0 ? "gain" : undefined}>
              {signedRupees(lastEvent.cash)} cash
            </p>
          </div>
        )}
      </WidgetResult>
    </>
  );
}

function BalanceStack({ widget }: { widget: BalanceWidget }) {
  const { inputs, onChange, disabled } = useControls();
  const amount = Number(inputs.loan);
  const { assets, liabilities, equity } = financedOven(widget.cost, amount);

  return (
    <>
      <ExactRange label="Loan for the oven" exactLabel="Loan (₹)" range={widget.loan} value={amount} format={rupees}
        onChange={(loan) => onChange({ loan })} disabled={disabled} />
      <WidgetResult label="Funded by the bakery" result={rupees(equity)}
        explanation={<>
          <p className="present-value-formula">{rupees(assets)} − {rupees(liabilities)} = {rupees(equity)}</p>
          <p>The oven stays at {rupees(assets)}. Borrowing {rupees(liabilities)} leaves {rupees(equity)} for the bakery to fund. This splits the oven’s price between the bank and the bakery.</p>
        </>}>
        <div className="accounting-balance-bars" aria-hidden="true">
          <div className="accounting-segments"><span data-tone="reference" style={{ flexGrow: 1 }} /></div>
          <div className="accounting-segments">
            {liabilities > 0 && <span data-tone="primary" style={{ flexGrow: liabilities }} />}
            {equity > 0 && <span data-tone="neutral" style={{ flexGrow: equity }} />}
          </div>
        </div>
        <dl className="accounting-rows">
          <div data-tone="reference"><dt>Oven (asset)</dt><dd>{rupees(assets)}</dd></div>
          <div data-tone="primary"><dt>Loan (liability)</dt><dd>{rupees(liabilities)}</dd></div>
          <div data-tone="neutral"><dt>Bakery’s own funding</dt><dd>{rupees(equity)}</dd></div>
        </dl>
      </WidgetResult>
    </>
  );
}

function EventSorter({ widget }: { widget: EventWidget }) {
  const { inputs, onChange, disabled } = useControls();
  const group = useId();
  const selected = widget.events.find(({ id }) => id === inputs.event);
  if (!selected) return null;
  const changed = statementEffects(selected.effects);

  return (
    <>
      <fieldset className="accounting-event-choices" disabled={disabled}>
        <legend className="field-label">Choose a bakery event</legend>
        {widget.events.map((event) => (
          <label className="answer-option" key={event.id}>
            <input type="radio" name={group} value={event.id} checked={event.id === selected.id}
              onChange={() => onChange({ event: event.id })} />
            <span>{event.label} · {rupees(event.amount)}</span>
          </label>
        ))}
      </fieldset>
      <WidgetResult label="Statements affected" result={changed.length} explanation={<p>{selected.explanation}</p>}>
        <dl className="accounting-rows accounting-statement-effects">
          {statements.map((statement) => (
            <div key={statement} data-tone={selected.effects[statement] ? "primary" : "reference"}>
              <dt>{statement}</dt><dd>{selected.effects[statement] ?? "No change"}</dd>
            </div>
          ))}
        </dl>
      </WidgetResult>
    </>
  );
}

function CafeSale({ widget }: { widget: SaleWidget }) {
  const { inputs, onChange, disabled } = useControls();
  const sale = Number(inputs.sale);
  const paid = Number(inputs.paid);
  const { profit, receivables, cash } = recordCafeSale(sale, paid, widget.cost);

  return (
    <>
      <div className="accounting-control-grid">
        <ExactRange label="Café invoice" exactLabel="Invoice (₹)" range={widget.sale} value={sale} format={rupees}
          onChange={(value) => onChange({ sale: value, paid })} disabled={disabled} />
        <ExactRange label="Paid on delivery" exactLabel="Paid (%)" range={widget.paid} value={paid} format={percent}
          onChange={(value) => onChange({ sale, paid: value })} disabled={disabled} />
      </div>
      <WidgetResult label="Profit from this sale" result={signedRupees(profit)}
        explanation={<>
          <p className="present-value-formula">{rupees(sale)} − {rupees(widget.cost)} = {rupees(profit)}</p>
          <p>Ingredients stay at {rupees(widget.cost)}. The café pays {paid}% now, so {rupees(cash)} goes into cash and {rupees(receivables)} remains due. The full invoice counts as sales on delivery.</p>
        </>}>
        <table className="accounting-table">
          <caption>What each statement records</caption>
          <tbody>
            <tr><th scope="row">Income statement <span>Profit</span></th><td>{signedRupees(profit)}</td></tr>
            <tr><th scope="row">Balance sheet <span>Unpaid café bill</span></th><td>{signedRupees(receivables)}</td></tr>
            <tr><th scope="row">Cash flow statement <span>Cash received</span></th><td>{signedRupees(cash)}</td></tr>
          </tbody>
        </table>
      </WidgetResult>
    </>
  );
}
