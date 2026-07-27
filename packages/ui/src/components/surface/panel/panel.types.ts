import type { HTMLAttributes, ReactElement, ReactNode } from 'react';

export interface PanelOwnProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export type PanelProps = PanelOwnProps &
  Omit<HTMLAttributes<HTMLDivElement>, keyof PanelOwnProps>;

export interface PanelHeaderProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export interface PanelTitleProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export interface PanelDescriptionProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export interface PanelContentProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export interface PanelFooterProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export interface PanelComponent {
  (props: PanelProps): ReactElement;
  readonly Header: (props: PanelHeaderProps) => ReactElement;
  readonly Title: (props: PanelTitleProps) => ReactElement;
  readonly Description: (props: PanelDescriptionProps) => ReactElement;
  readonly Content: (props: PanelContentProps) => ReactElement;
  readonly Footer: (props: PanelFooterProps) => ReactElement;
}
