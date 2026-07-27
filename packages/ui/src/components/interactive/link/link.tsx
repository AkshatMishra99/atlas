import NextLink from 'next/link';
import type { ReactElement, ReactNode } from 'react';

import { cn } from '../../../lib/cn';
import { LinkExternalIcon } from './link.external-icon';
import type { LinkProps } from './link.types';
import { linkVariants } from './link.variants';

interface LinkContentProps {
  readonly children: ReactNode;
  readonly showExternalIcon: boolean;
}

function LinkContent({
  children,
  showExternalIcon,
}: LinkContentProps): ReactElement {
  return (
    <>
      {children}
      {showExternalIcon ? <LinkExternalIcon /> : null}
    </>
  );
}

export function Link({
  children,
  href,
  variant,
  external = false,
  showExternalIcon,
  className,
  target,
  rel,
  ...rest
}: LinkProps): ReactElement {
  const resolvedShowExternalIcon = showExternalIcon ?? external;
  const resolvedClassName = cn(linkVariants({ variant }), className);
  const content = (
    <LinkContent showExternalIcon={resolvedShowExternalIcon}>
      {children}
    </LinkContent>
  );

  if (external) {
    const externalProps = {
      rel: rel ?? 'noopener noreferrer',
      target: target ?? '_blank',
    };

    return (
      <a
        {...rest}
        {...externalProps}
        className={resolvedClassName}
        href={href}
      >
        {content}
      </a>
    );
  }

  return (
    <NextLink className={resolvedClassName} href={href}>
      {content}
    </NextLink>
  );
}
