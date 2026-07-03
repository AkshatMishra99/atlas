import type { ReactNode } from 'react';

export type LabelTone = 'default' | 'muted' | 'accent' | 'danger';

export interface LabelProps {
  readonly tone: LabelTone;
  readonly children: ReactNode;
}
