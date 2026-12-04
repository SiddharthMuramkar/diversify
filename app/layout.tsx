import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/geist';
import '@fontsource-variable/newsreader/standard.css';
import './globals.css';
import { BRAND_NAME, BRAND_TAGLINE } from '@/lib/brand';
import { THEME_RESTORE_SCRIPT } from '@/lib/theme';

export const metadata: Metadata = {
  title: { template: `%s · ${BRAND_NAME}`, default: BRAND_NAME },
  description: BRAND_TAGLINE,
  applicationName: BRAND_NAME,
  openGraph: { siteName: BRAND_NAME, type: 'website', locale: 'en_IN' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-theme="dark" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: THEME_RESTORE_SCRIPT }} /></head>
      <body>{children}</body>
    </html>
  );
}
