import type { ComponentProps } from "react";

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
