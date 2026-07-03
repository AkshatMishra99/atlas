export interface ColorTokens {
  readonly background: {
    readonly primary: string;
    readonly secondary: string;
    readonly tertiary: string;
  };
  readonly surface: {
    readonly primary: string;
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
    readonly primary: string;
    readonly secondary: string;
    readonly purple: string;
  };
  readonly success: string;
  readonly warning: string;
  readonly danger: string;
}

export const colors = {
  background: {
    primary: '#030712',
    secondary: '#111827',
    tertiary: '#1F2937',
  },

  surface: {
    primary: '#111827',
    elevated: '#1F2937',
    hover: '#374151',
  },

  border: {
    subtle: '#1F2937',
    default: '#374151',
    strong: '#4B5563',
  },

  text: {
    primary: '#F8FAFC',
    secondary: '#CBD5E1',
    muted: '#94A3B8',
    inverse: '#030712',
  },

  accent: {
    primary: '#3B82F6',
    secondary: '#06B6D4',
    purple: '#8B5CF6',
  },

  success: '#22C55E',

  warning: '#F59E0B',

  danger: '#EF4444',
} as const satisfies ColorTokens;

export type Colors = typeof colors;
