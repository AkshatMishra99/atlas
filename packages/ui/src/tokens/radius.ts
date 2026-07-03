export interface RadiusTokens {
  readonly none: string;
  readonly sm: string;
  readonly md: string;
  readonly lg: string;
  readonly xl: string;
  readonly full: string;
}

export const radius = {
  none: '0',
  sm: '6px',
  md: '12px',
  lg: '20px',
  xl: '24px',
  full: '9999px',
} as const satisfies RadiusTokens;

export type Radius = typeof radius;
