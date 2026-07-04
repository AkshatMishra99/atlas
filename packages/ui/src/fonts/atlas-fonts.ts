import { Geist, Inter, JetBrains_Mono } from 'next/font/google';

import { cn } from '../lib/cn';

export const geistSans = Geist({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist',
});

export const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

export const atlasFontClassName = cn(
  geistSans.variable,
  inter.variable,
  jetbrainsMono.variable,
);
