'use client';

import type { ReactElement } from 'react';

import { cn } from '@atlas/ui';

import { useToast, type ToastVariant } from './toast-provider';

const variantClassNames: Record<ToastVariant, string> = {
  success:
    'border border-border-subtle border-l-4 border-l-success bg-surface-primary',
  error:
    'border border-border-subtle border-l-4 border-l-danger bg-surface-primary',
  warning:
    'border border-border-subtle border-l-4 border-l-warning bg-surface-primary',
  info:
    'border border-border-subtle border-l-4 border-l-accent-primary bg-surface-primary',
};

export function ToastViewport(): ReactElement {
  const { toasts, dismissToast } = useToast();

  return (
    <div
      aria-label="Notifications"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center gap-3 px-4 sm:items-end sm:px-6"
      role="region"
    >
      {toasts.map((toast) => (
        <div
          className={cn(
            'pointer-events-auto w-full max-w-sm rounded-lg border p-4 shadow-md',
            variantClassNames[toast.variant],
          )}
          key={toast.id}
          role="status"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold">{toast.title}</p>
              {toast.description ? (
                <p className="mt-1 text-sm text-text-secondary">
                  {toast.description}
                </p>
              ) : null}
            </div>
            <button
              aria-label={`Dismiss ${toast.title}`}
              className="rounded-md px-2 py-1 text-sm text-text-secondary hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary"
              type="button"
              onClick={() => {
                dismissToast(toast.id);
              }}
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
