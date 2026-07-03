export interface ShadowTokens {
  readonly sm: string;
  readonly md: string;
  readonly lg: string;
}

export const shadows = {
  sm: '0 2px 8px rgba(0,0,0,.08)',

  md: '0 8px 24px rgba(0,0,0,.15)',

  lg: '0 20px 60px rgba(0,0,0,.20)',
} as const satisfies ShadowTokens;

export type Shadows = typeof shadows;
