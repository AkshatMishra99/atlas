export interface ColorTokens {
  readonly background: {
    readonly primary: string;
    readonly secondary: string;
    readonly tertiary: string;
  };
  readonly surface: {
    readonly primary: string;
    /** Recessed fill inside a surface: table headers, wells, tracks, skeletons. */
    readonly secondary: string;
    readonly elevated: string;
    readonly hover: string;
  };
  readonly border: {
    readonly subtle: string;
    readonly default: string;
    readonly strong: string;
  };
  readonly text: {
    readonly primary: string;
    readonly secondary: string;
    readonly muted: string;
    readonly inverse: string;
  };
  readonly accent: {
    /** Accent safe for text, links, icons and focus rings on page surfaces. */
    readonly primary: string;
    readonly secondary: string;
    readonly purple: string;
    /** Filled accent backgrounds (primary buttons, selected chips). */
    readonly solid: string;
    readonly 'solid-hover': string;
    /** Text and icons placed on `solid`. */
    readonly contrast: string;
    /** Quiet tinted fill for active nav items and soft badges. */
    readonly subtle: string;
  };
  readonly success: string;
  readonly warning: string;
  readonly danger: string;
}

/**
 * Dark theme (default). Blue-tinted neutrals rather than pure gray, depth
 * carried by lighter surfaces and translucent hairline borders.
 */
export const colors = {
  background: {
    primary: '#0A0D14',
    secondary: '#0E121A',
    tertiary: '#151A24',
  },

  surface: {
    primary: '#11161F',
    secondary: '#171D28',
    elevated: '#1A2130',
    hover: '#202838',
  },

  border: {
    subtle: 'rgba(255, 255, 255, 0.07)',
    default: 'rgba(255, 255, 255, 0.11)',
    strong: 'rgba(255, 255, 255, 0.2)',
  },

  text: {
    primary: '#F1F4F9',
    secondary: '#B4BDCB',
    muted: '#8691A3',
    inverse: '#0A0D14',
  },

  accent: {
    primary: '#7DA8FF',
    secondary: '#5FD4E8',
    purple: '#A78BFA',
    solid: '#2563EB',
    'solid-hover': '#3B74F0',
    contrast: '#FFFFFF',
    subtle: 'rgba(125, 168, 255, 0.13)',
  },

  success: '#4ADE80',

  warning: '#FBBF24',

  danger: '#F87171',
} as const satisfies ColorTokens;

/**
 * Light theme. An off-white canvas lets white cards lift without heavy
 * outlines; accents and status colors are darkened to pass WCAG AA as text.
 */
export const lightColors = {
  background: {
    primary: '#F6F7F9',
    secondary: '#FBFBFC',
    tertiary: '#EEF0F3',
  },

  surface: {
    primary: '#FFFFFF',
    secondary: '#F2F4F7',
    elevated: '#FFFFFF',
    hover: '#EEF1F5',
  },

  border: {
    subtle: '#E7EAEE',
    default: '#DADFE5',
    strong: '#B6BECA',
  },

  text: {
    primary: '#0E1420',
    secondary: '#3A4556',
    muted: '#5D6979',
    inverse: '#FFFFFF',
  },

  accent: {
    primary: '#1F55D6',
    secondary: '#0E7490',
    purple: '#6D28D9',
    solid: '#2563EB',
    'solid-hover': '#1D4ED8',
    contrast: '#FFFFFF',
    subtle: 'rgba(37, 99, 235, 0.08)',
  },

  success: '#15803D',

  warning: '#B45309',

  danger: '#DC2626',
} as const satisfies ColorTokens;

export type Colors = typeof colors;
