import Link from "next/link";
import { landingWidgetSlots, type LandingWidgetSlot } from "@/lib/landing";

// The four Widget slots of the landing page. The page only places this
// component, so the Widgets can change without the page being edited.
//
// Each slot is a list item that is its own size container (`landing-widget`),
// so a Widget inside it can lay itself out by the slot's width. Until ticket
// #10 puts a Widget in a slot, the slot shows a card that names the idea and
// leads to the Class that teaches it.
//
// For ticket #10: keep the list and its items, and replace <SlotCard /> with
// the Widget for `slot.id`. A slot carries its label, its Class number, title
// and link, read from the Class catalogue on the server, so a client Widget
// can take them as props.
export default function LandingWidgets() {
  return (
    <ul className="landing-widgets">
      {landingWidgetSlots().map((slot) => (
        <li key={slot.id} className="landing-widget-slot" data-widget={slot.id}>
          <SlotCard slot={slot} />
        </li>
      ))}
    </ul>
  );
}

function SlotCard({ slot }: { slot: LandingWidgetSlot }) {
  return (
    <article className="landing-slot-card">
      <p className="eyebrow">Class {slot.classNumber} · {slot.classTitle}</p>
      <h3>{slot.label}</h3>
      <p className="landing-slot-teaser">{slot.teaser}</p>
      <p className="landing-slot-more">
        <Link className="landing-slot-link" href={slot.classHref}>
          See Class {slot.classNumber}<span className="visually-hidden">: {slot.classTitle}</span>
        </Link>
      </p>
    </article>
  );
}
