import Link from "next/link";
import type { ClassMenuEntry } from "@/lib/class-menu";
import type { NavCurrent } from "@/lib/site-nav";

// One Class as a row to follow: its title over "Class N · N of M Lessons
// available". The Classes menu, the small-screen menu and the not-found page
// all list the Classes with it.
export default function ClassRow({ entry, current, onClick }: { entry: ClassMenuEntry; current?: NavCurrent; onClick?: () => void }) {
  return (
    <Link className="class-link" href={entry.href} aria-current={current} onClick={onClick}>
      <span className="class-link-title">{entry.title}</span>
      <span className="class-link-meta">Class {entry.number} · {entry.availability}</span>
    </Link>
  );
}
