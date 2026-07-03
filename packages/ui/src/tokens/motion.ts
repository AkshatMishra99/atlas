export interface MotionTokens {
  readonly duration: {
    readonly fast: number;
    readonly normal: number;
    readonly slow: number;
    readonly hero: number;
  };
  readonly easing: {
    readonly standard: string;
    readonly entrance: string;
  };
}

export const motion = {
  duration: {
    fast: 150,
    normal: 250,
    slow: 400,
    hero: 800,
  },

  easing: {
    standard: 'ease-in-out',
    entrance: 'ease-out',
  },
} as const satisfies MotionTokens;

export type Motion = typeof motion;
