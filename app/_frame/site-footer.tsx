import Link from "next/link";
import { BRAND_NAME, BRAND_TAGLINE, NOT_ADVICE_NOTE } from "@/lib/brand";
import { classMenuEntries } from "@/lib/class-menu";
import { ABOUT_HREF, CLASSES_HREF, HOME_HREF } from "@/lib/site-nav";
import ThemeToggle from "./theme-toggle";

// The end of every page: where to go next, the theme, and what Diversify is
// not.
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell site-footer-shell">
        <div className="site-footer-brand">
          <Link className="brand" href={HOME_HREF}>{BRAND_NAME}</Link>
          <p>{BRAND_TAGLINE}</p>
        </div>
        <nav className="site-footer-nav" aria-label="Footer">
          <div>
            <h2>Classes</h2>
            <ul className="site-footer-classes">
              {classMenuEntries().map((entry) => (
                <li key={entry.href}><Link href={entry.href}>{entry.title}</Link></li>
              ))}
              <li><Link href={CLASSES_HREF}>All Classes</Link></li>
            </ul>
          </div>
          <div>
            <h2>{BRAND_NAME}</h2>
            <ul>
              <li><Link href={HOME_HREF}>Home</Link></li>
              <li><Link href={ABOUT_HREF}>About</Link></li>
            </ul>
          </div>
        </nav>
        <div className="site-footer-end">
          <p>{NOT_ADVICE_NOTE}</p>
          <ThemeToggle className="button" />
        </div>
      </div>
    </footer>
  );
}
