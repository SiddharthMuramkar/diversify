import { signOutAction } from "../actions";
import SignInLinks from "./sign-in-links";
import SignOutButton from "./sign-out-button";

// Sign in and sign up for a visitor, the account name and sign out for a
// learner, and nothing at all when the app runs the Lesson locally with no
// accounts.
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
  return <SignInLinks />;
}
