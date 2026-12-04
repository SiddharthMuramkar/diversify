import { classMenuEntries } from "@/lib/class-menu";
import { getFrameViewer, isLocalLesson } from "@/lib/server/auth";
import BrandLink from "./brand-link";
import AuthActions from "./auth-actions";
import MobileMenu from "./mobile-menu";
import SiteNav from "./site-nav";
import ThemeToggle from "./theme-toggle";

// The sticky bar at the top of every page. It reads the Class catalogue and
// the viewer here, on the server, and hands the client parts plain data.
export default async function SiteHeader() {
  const viewer = await getFrameViewer();
  const classes = classMenuEntries();
  const auth = <AuthActions authenticated={Boolean(viewer)} authEnabled={!isLocalLesson()} />;

  return (
    <header className="site-header">
      <div className="page-shell site-bar">
        <BrandLink />
        <SiteNav classes={classes} />
        <div className="site-actions">
          <ThemeToggle />
          {auth}
        </div>
        <MobileMenu classes={classes}>{auth}</MobileMenu>
      </div>
    </header>
  );
}
