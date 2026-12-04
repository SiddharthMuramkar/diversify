"use client";

import { THEME_KEY, type Theme } from "@/lib/theme";

// The button holds no state. The theme is an attribute on <html>, and CSS
// shows whichever label names the theme the button switches to. So every
// toggle on the page stays in step, and the server and the browser render
// the same markup whatever theme is saved.
export default function ThemeToggle({ className = "button quiet" }: { className?: string }) {
  function toggleTheme() {
    const next: Theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // The theme still applies during this visit.
    }
  }

  return (
    <button className={className} type="button" onClick={toggleTheme}>
      <span className="theme-to-light">Light theme</span>
      <span className="theme-to-dark">Dark theme</span>
    </button>
  );
}
