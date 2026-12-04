// The theme lives on <html data-theme>. Dark is the default and is what the
// server renders. A visitor's choice is kept under this key.
export const THEME_KEY = 'diversify-theme';

export type Theme = 'dark' | 'light';

// Runs from <head>, before the first paint, so a saved light theme never
// flashes dark. Storage can be blocked; the page then stays dark.
export const THEME_RESTORE_SCRIPT = `try { if (localStorage.getItem('${THEME_KEY}') === 'light') document.documentElement.dataset.theme = 'light'; } catch {}`;
