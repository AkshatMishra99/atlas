import type { Metadata } from 'next';

import { atlasFontClassName, atlasThemeStylesheet } from '@atlas/ui';

import './globals.css';

export const metadata: Metadata = {
  title: 'Atlas Handbook',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={atlasFontClassName}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: atlasThemeStylesheet }} />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
