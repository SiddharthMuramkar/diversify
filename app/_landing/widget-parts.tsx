import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import WidgetShell from "../widget-shell";

// Pieces shared by the four landing Widgets (WIDGETS.md §2 to §5). They hold no
// state and import no catalogue copy, so client Widgets can use them freely.

// The Class a Widget belongs to. The landing page builds it on the server from the
// slot's Class (`app/_landing/landing-widgets.tsx`) and passes it down as a prop.
export type WidgetClassLink = { number: number; title: string; href: string };

// Header → controls → result → visual → takeaway, in the Widget shell every Widget
// uses. The shell is a size container named `widget`, so everything inside lays out
// by the Widget's own width.
export function LandingWidgetShell({
  titleId,
  classLink,
  title,
  description,
  children,
  takeaway,
}: {
  titleId: string;
  classLink: WidgetClassLink;
  title: string;
  description: ReactNode;
  children: ReactNode;
  takeaway: ReactNode;
}) {
  return (
    <WidgetShell className="landing-widget" aria-labelledby={titleId}>
      <header className="landing-widget-header">
        <Link className="landing-widget-class" href={classLink.href}>
          Class {classLink.number} · {classLink.title}
        </Link>
        <h3 id={titleId}>{title}</h3>
        <p className="landing-widget-description">{description}</p>
      </header>
      {children}
      <p className="landing-widget-takeaway">{takeaway}</p>
    </WidgetShell>
  );
}

// A native slider with a real label, its live value on the right of the label,
// and the same value spoken through aria-valuetext.
export function RangeField({
  id,
  label,
  valueText,
  spokenText,
  ...input
}: {
  id: string;
  label: string;
  valueText: string;
  spokenText?: string;
} & Omit<ComponentPropsWithoutRef<"input">, "id" | "type">) {
  return (
    <div className="landing-widget-field">
      <label className="landing-widget-label" htmlFor={id}>
        <span>{label}</span>
        <span className="landing-widget-value" aria-hidden="true">{valueText}</span>
      </label>
      <input id={id} type="range" aria-valuetext={spokenText ?? valueText} {...input} />
    </div>
  );
}

// The result panel: one key number, and optionally a secondary value beside it.
export function ResultPanel({ children }: { children: ReactNode }) {
  return <div className="landing-widget-result">{children}</div>;
}

export function KeyResult({ label, value, note, forIds }: { label: string; value: string; note: ReactNode; forIds: string }) {
  return (
    <div className="landing-widget-primary">
      <p className="landing-widget-result-label">{label}</p>
      <output className="landing-widget-key" htmlFor={forIds}>{value}</output>
      <p className="landing-widget-note">{note}</p>
    </div>
  );
}

export function SecondaryResult({ label, value, note }: { label: string; value: string; note: ReactNode }) {
  return (
    <div className="landing-widget-secondary">
      <p className="landing-widget-result-label">{label}</p>
      <p className="landing-widget-secondary-value">{value}</p>
      <p className="landing-widget-note">{note}</p>
    </div>
  );
}
