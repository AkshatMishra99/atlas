import type { ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import type {
  CalloutComponent,
  CalloutDescriptionProps,
  CalloutProps,
  CalloutTitleProps,
} from './callout.types';
import {
  calloutBodyVariants,
  calloutDescriptionVariants,
  calloutIconVariants,
  calloutTitleVariants,
  calloutVariants,
} from './callout.variants';

function CalloutRoot({
  children,
  variant,
  icon,
  className,
  ...rest
}: CalloutProps): ReactElement {
  return (
    <aside
      className={cn(calloutVariants({ variant }), className)}
      role="note"
      {...rest}
    >
      {icon ? (
        <span aria-hidden="true" className={calloutIconVariants()}>
          {icon}
        </span>
      ) : null}
      <div className={calloutBodyVariants()}>{children}</div>
    </aside>
  );
}

function CalloutTitle({
  children,
  className,
}: CalloutTitleProps): ReactElement {
  return (
    <p className={cn(calloutTitleVariants(), className)}>{children}</p>
  );
}

function CalloutDescription({
  children,
  className,
}: CalloutDescriptionProps): ReactElement {
  return (
    <p className={cn(calloutDescriptionVariants(), className)}>{children}</p>
  );
}

export const Callout = Object.assign(CalloutRoot, {
  Title: CalloutTitle,
  Description: CalloutDescription,
}) as CalloutComponent;
