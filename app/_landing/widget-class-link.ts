import { findClass } from "@/lib/catalogue";
import { classHref } from "@/lib/site-nav";
import type { WidgetClassLink } from "./widget-parts";

// The Class each landing Widget belongs to (reports/issue-4.md, "All slugs").
export const WIDGET_CLASS_SLUGS = {
  presentValue: "basics-of-finance",
  compoundGrowth: "numbers-and-stats",
  basisPoints: "money-in-the-real-world",
  diversification: "diversification",
} as const;

// Reads the Class catalogue, so call it on the server and pass the result to the
// client Widget. That keeps the catalogue's copy out of the browser bundle.
export function widgetClassLink(classSlug: string): WidgetClassLink {
  const classEntry = findClass(classSlug);
  if (!classEntry) throw new Error(`No Class with the slug "${classSlug}".`);
  return { number: classEntry.number, title: classEntry.title, href: classHref(classEntry) };
}
