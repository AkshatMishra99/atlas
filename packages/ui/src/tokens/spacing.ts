export interface SpacingTokens {
  readonly 0: string;
  readonly 1: string;
  readonly 2: string;
  readonly 3: string;
  readonly 4: string;
  readonly 6: string;
  readonly 8: string;
  readonly 12: string;
  readonly 16: string;
  readonly 20: string;
  readonly 24: string;
  readonly 32: string;
}

export const spacing = {
  0: '0',
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  6: '1.5rem',
  8: '2rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
  24: '6rem',
  32: '8rem',
} as const satisfies SpacingTokens;

export type Spacing = typeof spacing;
