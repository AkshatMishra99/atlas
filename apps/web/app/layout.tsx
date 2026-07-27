import type { Metadata } from 'next';

import { profile } from '@atlas/content';
import { atlasFontClassName, atlasThemeStylesheet } from '@atlas/ui';

import './globals.css';

export const metadata: Metadata = {
  title: `${profile.name} — Portfolio`,
  description: profile.valueProposition,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={atlasFontClassName}
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: atlasThemeStylesheet }} />
      </head>
      <body className="bg-background-primary text-text-primary" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
