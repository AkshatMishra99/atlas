import { atlasFontFamilyStacks } from '../fonts/constants';

export interface TypographyTokens {
  readonly fontFamily: {
    readonly heading: string;
    readonly body: string;
    readonly mono: string;
  };
  readonly fontWeight: {
    readonly regular: number;
    readonly medium: number;
    readonly semibold: number;
    readonly bold: number;
  };
  readonly fontSize: {
    readonly xs: string;
    readonly sm: string;
    readonly base: string;
    readonly lg: string;
    readonly xl: string;
    readonly '2xl': string;
    readonly '3xl': string;
    readonly '4xl': string;
    readonly '5xl': string;
    readonly hero: string;
  };
}

export const typography = {
  fontFamily: {
    heading: atlasFontFamilyStacks.heading,
    body: atlasFontFamilyStacks.body,
    mono: atlasFontFamilyStacks.mono,
  },

  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '2rem',
    '4xl': '2.5rem',
    '5xl': '3.5rem',
    hero: '4.5rem',
  },
} as const satisfies TypographyTokens;

export type Typography = typeof typography;
