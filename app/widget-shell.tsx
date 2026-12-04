import Link from "next/link";
import type { ComponentProps } from "react";
import type { ClassLink } from "@/lib/site-nav";

// The frame every Widget sits in, inside a Lesson or anywhere else.
//
// The outer element is a size container named "widget", so the Widget's
// contents respond to the Widget's own width, not the screen's or the pane's.
// A container cannot restyle itself, so the surface, border and padding are
// on the inner element. The shell takes the width it is given, up to 760px.
export default function WidgetShell({ children, className, ...section }: ComponentProps<"section">) {
  return (
    <section {...section} className={className ? `widget-shell ${className}` : "widget-shell"}>
      <div className="widget">{children}</div>
    </section>
  );
}

// A Widget's eyebrow: the Class that teaches its idea, as a link to that
// Class (WIDGETS.md §8). The same line on the landing page and in a Lesson.
export function WidgetClass({ classLink }: { classLink: ClassLink }) {
  return (
    <Link className="widget-class" href={classLink.href}>
      Class {classLink.number} · {classLink.title}
    </Link>
  );
}
