import type { ReactElement } from 'react';

import { cn } from '../../lib/cn';
import type { AtlasBrandProps } from './brand.types';
import { brandTaglineVariants, brandTitleVariants } from './brand.variants';

export function AtlasBrand({ className }: AtlasBrandProps): ReactElement {
  return (
    <div
      aria-label="Atlas — Personal Engineering Platform"
      className={cn('flex flex-col gap-1', className)}
    >
      <span className={brandTitleVariants()}>ATLAS</span>
      <span className={brandTaglineVariants()}>
        Personal Engineering Platform
      </span>
    </div>
  );
}
