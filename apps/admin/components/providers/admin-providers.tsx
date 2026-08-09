'use client';

import type { ReactElement, ReactNode } from 'react';

import { ConfirmationDialog, ConfirmationProvider } from '../dialogs';
import { ToastProvider, ToastViewport } from '../feedback/toast';

interface AdminProvidersProps {
  readonly children: ReactNode;
}

export function AdminProviders({ children }: AdminProvidersProps): ReactElement {
  return (
    <ToastProvider>
      <ConfirmationProvider>
        {children}
        <ToastViewport />
        <ConfirmationDialog />
      </ConfirmationProvider>
    </ToastProvider>
  );
}
