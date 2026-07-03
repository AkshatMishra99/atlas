import type { ReactNode } from 'react';

export interface CodeProps {
  readonly inline?: boolean;
  readonly children: ReactNode;
}
