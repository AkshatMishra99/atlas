import type { Metadata } from 'next';

import { atlasThemeStylesheet } from '@atlas/ui';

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
    <html lang="en" data-theme="dark">
      <head>
        <style dangerouslySetInnerHTML={{ __html: atlasThemeStylesheet }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
