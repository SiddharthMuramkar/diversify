import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/geist';
import '@fontsource-variable/newsreader/standard.css';
import './globals.css';
import { BRAND_NAME, BRAND_TAGLINE } from '@/lib/brand';

export const metadata: Metadata = {
  title: { template: `%s · ${BRAND_NAME}`, default: BRAND_NAME },
  description: BRAND_TAGLINE,
  applicationName: BRAND_NAME,
  openGraph: { siteName: BRAND_NAME, type: 'website', locale: 'en_IN' },
};

const restoreTheme = "try { if (localStorage.getItem('diversify-theme') === 'light') document.documentElement.dataset.theme = 'light'; } catch {}";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-theme="dark" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: restoreTheme }} /></head>
      <body>{children}</body>
    </html>
  );
}
