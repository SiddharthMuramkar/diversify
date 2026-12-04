import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/geist';
import '@fontsource-variable/newsreader/standard.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Value It · Present value',
  description: 'Explore what a future payment is worth today in an interactive finance lesson.',
};

const restoreTheme = "try { if (localStorage.getItem('value-it-theme') === 'light') document.documentElement.dataset.theme = 'light'; } catch {}";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-theme="dark" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: restoreTheme }} /></head>
      <body>{children}</body>
    </html>
  );
}
