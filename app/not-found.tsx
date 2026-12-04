import type { Metadata } from "next";
import Link from "next/link";
import { classMenuEntries } from "@/lib/class-menu";
import { CLASSES_HREF, HOME_HREF } from "@/lib/site-nav";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="page-shell page-content not-found">
      <div>
        <p className="eyebrow">Error 404</p>
        <h1>We can’t find that page</h1>
        <p className="not-found-lede">The address may be mistyped, or the page may have moved. Nothing is lost: every Class and Lesson is one step from here.</p>
        <div className="not-found-actions">
          <Link className="button primary" href={CLASSES_HREF}>Browse the Classes</Link>
          <Link className="button" href={HOME_HREF}>Go to the home page</Link>
        </div>
      </div>
      <section className="not-found-classes" aria-labelledby="not-found-classes-title">
        <h2 id="not-found-classes-title">Or go straight to a Class</h2>
        <ul>
          {classMenuEntries().map((entry) => (
            <li key={entry.href}>
              <Link className="class-link" href={entry.href}>
                <span className="class-link-title">{entry.title}</span>
                <span className="class-link-meta">Class {entry.number} · {entry.availability}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
