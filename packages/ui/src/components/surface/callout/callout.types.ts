import type { HTMLAttributes, ReactElement, ReactNode } from 'react';

export type CalloutVariant = 'info' | 'success' | 'warning' | 'danger';

export interface CalloutOwnProps {
  readonly children: ReactNode;
  readonly variant?: CalloutVariant;
  readonly icon?: ReactNode;
  readonly className?: string;
}

export type CalloutProps = CalloutOwnProps &
  Omit<HTMLAttributes<HTMLElement>, keyof CalloutOwnProps>;

export interface CalloutTitleProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export interface CalloutDescriptionProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export interface CalloutComponent {
  (props: CalloutProps): ReactElement;
  readonly Title: (props: CalloutTitleProps) => ReactElement;
  readonly Description: (props: CalloutDescriptionProps) => ReactElement;
}
