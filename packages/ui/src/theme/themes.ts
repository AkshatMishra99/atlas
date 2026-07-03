import {
  colors,
  motion,
  radius,
  shadows,
  spacing,
  typography,
  type ColorTokens,
  type Motion,
  type Radius,
  type Shadows,
  type Spacing,
  type Typography,
} from '../tokens';

export interface Theme {
  readonly colors: ColorTokens;
  readonly typography: Typography;
  readonly spacing: Spacing;
  readonly radius: Radius;
  readonly shadows: Shadows;
  readonly motion: Motion;
}

export type SemanticColorGroup = 'background' | 'surface' | 'text';

export type SemanticColorOverrides = {
  readonly [K in SemanticColorGroup]?: ColorTokens[K];
};

export const lightSemanticColorOverrides = {
  background: {
    primary: '#FFFFFF',
    secondary: '#F8FAFC',
    tertiary: '#F1F5F9',
  },

  surface: {
    primary: '#FFFFFF',
    elevated: '#F8FAFC',
    hover: '#E2E8F0',
  },

  text: {
    primary: '#0F172A',
    secondary: '#334155',
    muted: '#64748B',
    inverse: '#FFFFFF',
  },
} as const satisfies SemanticColorOverrides;

function withSemanticColorOverrides(
  base: ColorTokens,
  overrides: SemanticColorOverrides,
): ColorTokens {
  return {
    ...base,
    background: overrides.background ?? base.background,
    surface: overrides.surface ?? base.surface,
    text: overrides.text ?? base.text,
  };
}

export const darkTheme = {
  colors,
  typography,
  spacing,
  radius,
  shadows,
  motion,
} as const satisfies Theme;

export const lightTheme = {
  ...darkTheme,
  colors: withSemanticColorOverrides(colors, lightSemanticColorOverrides),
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
