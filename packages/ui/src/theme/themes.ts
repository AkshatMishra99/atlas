import {
  colors,
  lightColors,
  lightShadows,
  motion,
  radius,
  shadows,
  spacing,
  typography,
  type ColorTokens,
  type Motion,
  type Radius,
  type ShadowTokens,
  type Spacing,
  type Typography,
} from '../tokens';

export interface Theme {
  readonly colors: ColorTokens;
  readonly typography: Typography;
  readonly spacing: Spacing;
  readonly radius: Radius;
  readonly shadows: ShadowTokens;
  readonly motion: Motion;
}

export const darkTheme = {
  colors,
  typography,
  spacing,
  radius,
  shadows,
  motion,
} as const satisfies Theme;

/**
 * Light is a complete color and elevation theme, not an override of a few
 * groups: borders, accents, status colors and shadows all have light values.
 */
export const lightTheme = {
  ...darkTheme,
  colors: lightColors,
  shadows: lightShadows,
} as const satisfies Theme;

export const themes = {
  dark: darkTheme,
  light: lightTheme,
} as const;

export type ThemeName = keyof typeof themes;

export const defaultTheme: ThemeName = 'dark';

export function getTheme(themeName: ThemeName): Readonly<Theme> {
  return themes[themeName];
}
