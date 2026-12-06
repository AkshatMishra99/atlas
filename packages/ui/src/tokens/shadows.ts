export interface ShadowTokens {
  readonly sm: string;
  readonly md: string;
  readonly lg: string;
}

/** Dark theme: deeper, mostly used on overlays; surfaces lift by lightness. */
export const shadows = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.35)',

  md: '0 1px 2px rgba(0, 0, 0, 0.3), 0 6px 20px rgba(0, 0, 0, 0.35)',

  lg: '0 4px 10px rgba(0, 0, 0, 0.3), 0 24px 60px rgba(0, 0, 0, 0.5)',
} as const satisfies ShadowTokens;

/** Light theme: layered, slate-tinted, low opacity so they read as lift, not smudge. */
export const lightShadows = {
  sm: '0 1px 2px rgba(16, 24, 40, 0.05)',

  md: '0 1px 2px rgba(16, 24, 40, 0.04), 0 4px 14px rgba(16, 24, 40, 0.07)',

  lg: '0 4px 8px rgba(16, 24, 40, 0.04), 0 18px 44px rgba(16, 24, 40, 0.12)',
} as const satisfies ShadowTokens;

export type Shadows = typeof shadows;
