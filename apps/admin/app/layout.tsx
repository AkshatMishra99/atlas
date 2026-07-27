import type { Metadata } from 'next';

import { atlasFontClassName, atlasThemeStylesheet } from '@atlas/ui';

import './globals.css';

export const metadata: Metadata = {
  title: 'Atlas Admin',
  description: 'Internal portfolio content management for Project Atlas.',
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
