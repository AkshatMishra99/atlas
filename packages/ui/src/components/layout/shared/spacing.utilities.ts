import type { LayoutSpacing } from './spacing.types';

export const gapClasses = {
  0: 'gap-0',
  1: 'gap-1',
  2: 'gap-2',
  3: 'gap-3',
  4: 'gap-4',
  6: 'gap-6',
  8: 'gap-8',
  12: 'gap-12',
  16: 'gap-16',
  20: 'gap-20',
  24: 'gap-24',
  32: 'gap-32',
} as const satisfies Record<LayoutSpacing, string>;

export const paddingClasses = {
  0: 'p-0',
  1: 'p-1',
  2: 'p-2',
  3: 'p-3',
  4: 'p-4',
  6: 'p-6',
  8: 'p-8',
  12: 'p-12',
  16: 'p-16',
  20: 'p-20',
  24: 'p-24',
  32: 'p-32',
} as const satisfies Record<LayoutSpacing, string>;

export const widthClasses = {
  0: 'w-0',
  1: 'w-1',
  2: 'w-2',
  3: 'w-3',
  4: 'w-4',
  6: 'w-6',
  8: 'w-8',
  12: 'w-12',
  16: 'w-16',
  20: 'w-20',
  24: 'w-24',
  32: 'w-32',
} as const satisfies Record<LayoutSpacing, string>;

export const heightClasses = {
  0: 'h-0',
  1: 'h-1',
  2: 'h-2',
  3: 'h-3',
  4: 'h-4',
  6: 'h-6',
  8: 'h-8',
  12: 'h-12',
  16: 'h-16',
  20: 'h-20',
  24: 'h-24',
  32: 'h-32',
} as const satisfies Record<LayoutSpacing, string>;

export type LayoutAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';

export type LayoutJustify =
  | 'start'
  | 'center'
  | 'end'
  | 'between'
  | 'around'
  | 'evenly';

export const alignClasses = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
  baseline: 'items-baseline',
} as const satisfies Record<LayoutAlign, string>;

export const justifyClasses = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
  around: 'justify-around',
  evenly: 'justify-evenly',
} as const satisfies Record<LayoutJustify, string>;
