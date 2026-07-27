import type { ReactElement } from 'react';

import { cn } from '../../../lib/cn';
import { Card } from '../card';
import type {
  PanelComponent,
  PanelContentProps,
  PanelDescriptionProps,
  PanelFooterProps,
  PanelHeaderProps,
  PanelProps,
  PanelTitleProps,
} from './panel.types';
import {
  panelContentVariants,
  panelDescriptionVariants,
  panelFooterVariants,
  panelHeaderVariants,
  panelTitleVariants,
  panelVariants,
} from './panel.variants';

function PanelRoot({ children, className, ...rest }: PanelProps): ReactElement {
  return (
    <Card className={cn(panelVariants(), className)} {...rest}>
      {children}
    </Card>
  );
}

function PanelHeader({
  children,
  className,
}: PanelHeaderProps): ReactElement {
  return (
    <div className={cn(panelHeaderVariants(), className)}>{children}</div>
  );
}

function PanelTitle({ children, className }: PanelTitleProps): ReactElement {
  return (
    <h3 className={cn(panelTitleVariants(), className)}>{children}</h3>
  );
}

function PanelDescription({
  children,
  className,
}: PanelDescriptionProps): ReactElement {
  return (
    <p className={cn(panelDescriptionVariants(), className)}>{children}</p>
  );
}

function PanelContent({
  children,
  className,
}: PanelContentProps): ReactElement {
  return (
    <div className={cn(panelContentVariants(), className)}>{children}</div>
  );
}

function PanelFooter({
  children,
  className,
}: PanelFooterProps): ReactElement {
  return (
    <div className={cn(panelFooterVariants(), className)}>{children}</div>
  );
}

export const Panel = Object.assign(PanelRoot, {
  Header: PanelHeader,
  Title: PanelTitle,
  Description: PanelDescription,
  Content: PanelContent,
  Footer: PanelFooter,
}) as PanelComponent;
