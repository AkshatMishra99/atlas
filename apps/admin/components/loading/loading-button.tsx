'use client';

import type { ReactElement } from 'react';

import { Button, type ButtonProps } from '@atlas/ui';

export interface LoadingButtonProps extends ButtonProps {
  readonly loading?: boolean;
}

export function LoadingButton({
  loading = false,
  disabled,
  children,
  ...rest
}: LoadingButtonProps): ReactElement {
  return (
    <Button disabled={disabled || loading} loading={loading} {...rest}>
      {children}
    </Button>
  );
}
