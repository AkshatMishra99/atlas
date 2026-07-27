import type { ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import type { DividerProps } from './divider.types';
import {
  dividerContainerVariants,
  dividerLabelVariants,
  dividerLineVariants,
} from './divider.variants';

export function Divider({
  children,
  orientation = 'horizontal',
  className,
  ...rest
}: DividerProps): ReactElement {
  if (children == null) {
    if (orientation === 'horizontal') {
      return (
        <hr
          {...rest}
          className={cn(dividerLineVariants({ orientation }), className)}
        />
      );
    }

    return (
      <div
        {...rest}
        aria-orientation="vertical"
        className={cn(dividerLineVariants({ orientation }), className)}
        role="separator"
      />
    );
  }

  const lineClassName = cn(
    dividerLineVariants({ orientation }),
    'flex-1',
  );

  return (
    <div
      {...rest}
      aria-orientation={orientation}
      className={cn(dividerContainerVariants({ orientation }), className)}
      role="separator"
    >
      <div aria-hidden="true" className={lineClassName} />
      <span className={dividerLabelVariants()}>{children}</span>
      <div aria-hidden="true" className={lineClassName} />
    </div>
  );
}
