import { SIGN_IN_HREF, SIGN_UP_HREF } from "@/lib/site-nav";
import { signOutAction } from "../actions";
import SignOutButton from "./sign-out-button";

// Sign in and sign up for a visitor, the account name and sign out for a
// learner, and nothing at all when the app runs the Lesson locally with no
// accounts. The sign-in links are plain links: they lead to a route that
// redirects to the sign-in service, so they must load in full.
export default function AuthActions({ viewer, authEnabled }: { viewer: { label: string } | null; authEnabled: boolean }) {
  if (viewer) {
    return (
      <>
        <span className="account-name">{viewer.label}</span>
        <form action={signOutAction}><SignOutButton /></form>
      </>
    );
  }
  if (!authEnabled) return null;
  return (
    <>
      <a className="button quiet" href={SIGN_IN_HREF}>Sign in</a>
      <a className="button" href={SIGN_UP_HREF}>Sign up</a>
    </>
  );
}
