import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { atlasFontClassName, atlasThemeStylesheet } from '@atlas/ui';

import { ThemeProvider } from '../components/theme/theme-provider';

import './globals.css';

export const metadata: Metadata = {
  title: 'Atlas Admin',
  description: 'Internal portfolio content management for Project Atlas.',
  // Internal tool: never in search results.
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): ReactElement {
  return (
    <html
      lang="en"
      className={atlasFontClassName}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: atlasThemeStylesheet }} />
      </head>
      <body className="bg-background-primary text-text-primary" suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
