export const atlasFontVariables = {
  geist: '--font-geist',
  inter: '--font-inter',
  jetbrainsMono: '--font-jetbrains-mono',
} as const;

export type AtlasFontVariable =
  (typeof atlasFontVariables)[keyof typeof atlasFontVariables];

function toFontFamilyReference(value: AtlasFontVariable | string): string {
  return value.startsWith('--') ? `var(${value})` : value;
}

export function buildFontFamilyStack(
  parts: ReadonlyArray<AtlasFontVariable | string>,
): string {
  return parts.map(toFontFamilyReference).join(', ');
}

export const atlasFontFamilyStacks = {
  heading: buildFontFamilyStack([
    atlasFontVariables.geist,
    'system-ui',
    'sans-serif',
  ]),
  body: buildFontFamilyStack([
    atlasFontVariables.inter,
    'system-ui',
    'sans-serif',
  ]),
  mono: buildFontFamilyStack([
    atlasFontVariables.jetbrainsMono,
    'ui-monospace',
    'monospace',
  ]),
} as const;
