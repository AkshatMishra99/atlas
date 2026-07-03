import {
  darkTheme,
  lightSemanticColorOverrides,
  type SemanticColorOverrides,
  type Theme,
} from './themes';

type CssVariableMap = Readonly<Record<string, string>>;

function flattenLeafMap(
  values: Readonly<Record<string, string | number>>,
  prefix: string,
): Record<string, string> {
  return Object.fromEntries(
    Object.entries(values).map(([key, value]) => [
      `--${prefix}-${key}`,
      String(value),
    ]),
  );
}

function colorsToCssVariables(themeColors: Theme['colors']): Record<string, string> {
  return {
    ...flattenLeafMap(themeColors.background, 'color-background'),
    ...flattenLeafMap(themeColors.surface, 'color-surface'),
    ...flattenLeafMap(themeColors.border, 'color-border'),
    ...flattenLeafMap(themeColors.text, 'color-text'),
    ...flattenLeafMap(themeColors.accent, 'color-accent'),
    '--color-success': themeColors.success,
    '--color-warning': themeColors.warning,
    '--color-danger': themeColors.danger,
  };
}

function typographyToCssVariables(themeTypography: Theme['typography']): Record<string, string> {
  return {
    ...flattenLeafMap(themeTypography.fontFamily, 'font-family'),
    ...flattenLeafMap(themeTypography.fontWeight, 'font-weight'),
    ...flattenLeafMap(themeTypography.fontSize, 'font-size'),
  };
}

function motionToCssVariables(themeMotion: Theme['motion']): Record<string, string> {
  return {
    ...flattenLeafMap(themeMotion.duration, 'motion-duration'),
    ...flattenLeafMap(themeMotion.easing, 'motion-easing'),
  };
}

export function themeToCssVariables(theme: Theme): CssVariableMap {
  return {
    ...colorsToCssVariables(theme.colors),
    ...typographyToCssVariables(theme.typography),
    ...flattenLeafMap(theme.spacing, 'spacing'),
    ...flattenLeafMap(theme.radius, 'radius'),
    ...flattenLeafMap(theme.shadows, 'shadow'),
    ...motionToCssVariables(theme.motion),
  };
}

export function semanticColorOverridesToCssVariables(
  overrides: SemanticColorOverrides,
): CssVariableMap {
  const variables: Record<string, string> = {};

  if (overrides.background) {
    Object.assign(
      variables,
      flattenLeafMap(overrides.background, 'color-background'),
    );
  }

  if (overrides.surface) {
    Object.assign(variables, flattenLeafMap(overrides.surface, 'color-surface'));
  }

  if (overrides.text) {
    Object.assign(variables, flattenLeafMap(overrides.text, 'color-text'));
  }

  return variables;
}

export function generateCssVariableBlock(
  variables: CssVariableMap,
  selector: string,
): string {
  const declarations = Object.entries(variables)
    .map(([name, value]) => `  ${name}: ${value};`)
    .join('\n');

  return `${selector} {\n${declarations}\n}`;
}

export const darkThemeCssVariables = themeToCssVariables(darkTheme);

export const lightThemeCssVariables = semanticColorOverridesToCssVariables(
  lightSemanticColorOverrides,
);

export const darkThemeCssBlock = generateCssVariableBlock(
  darkThemeCssVariables,
  ':root',
);

export const lightThemeCssBlock = generateCssVariableBlock(
  lightThemeCssVariables,
  ':root[data-theme="light"], [data-theme="light"]',
);

export const atlasThemeStylesheet = `${darkThemeCssBlock}\n\n${lightThemeCssBlock}`;

export type CssVariableName = keyof ReturnType<typeof themeToCssVariables>;
