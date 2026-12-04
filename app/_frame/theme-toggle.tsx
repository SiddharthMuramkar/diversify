"use client";

import { THEME_KEY, type Theme } from "@/lib/theme";
import styles from "./theme-toggle.module.css";

// The button holds no state. The theme is an attribute on <html>, and CSS
// shows the icon and accessible label for the theme the button switches to. Every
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
    <button className={`${className} ${styles.toggle}`} type="button" onClick={toggleTheme}>
      <span className={styles.toLight}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </svg>
        <span className="visually-hidden">Switch to light theme</span>
      </span>
      <span className={styles.toDark}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M20.8 14.5A9 9 0 0 1 9.5 3.2 9 9 0 1 0 20.8 14.5Z" />
        </svg>
        <span className="visually-hidden">Switch to dark theme</span>
      </span>
    </button>
  );
}
