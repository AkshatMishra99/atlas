import type { AnchorHTMLAttributes, ReactNode } from 'react';

export type LinkVariant = 'default' | 'muted' | 'primary' | 'inherit';

export interface LinkOwnProps {
  readonly children: ReactNode;
  readonly href: string;
  readonly variant?: LinkVariant;
  readonly external?: boolean;
  readonly showExternalIcon?: boolean;
  readonly className?: string;
}

export type LinkProps = LinkOwnProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkOwnProps>;
