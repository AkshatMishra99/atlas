'use client';

import type { ReactElement } from 'react';

import { cn } from '@atlas/ui';

import { useToast, type ToastVariant } from './toast-provider';

const variantIconClassNames: Record<ToastVariant, string> = {
  success: 'bg-success/14 text-success',
  error: 'bg-danger/14 text-danger',
  warning: 'bg-warning/16 text-warning',
  info: 'bg-accent-subtle text-accent-primary',
};

function ToastIcon({ variant }: { readonly variant: ToastVariant }): ReactElement {
  const path =
    variant === 'success'
      ? 'M5 10.5l3 3 7-7'
      : variant === 'info'
        ? 'M10 9v5M10 6.5v.01'
        : 'M10 6v5M10 14v.01';

  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-6 shrink-0 items-center justify-center rounded-full',
        variantIconClassNames[variant],
      )}
    >
      <svg className="size-3.5" fill="none" viewBox="0 0 20 20">
        <path
          d={path}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.2"
        />
      </svg>
    </span>
  );
}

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
          className="pointer-events-auto w-full max-w-sm rounded-lg border border-border-subtle bg-surface-elevated p-4 shadow-lg"
          key={toast.id}
          role="status"
        >
          <div className="flex items-start gap-3">
            <ToastIcon variant={toast.variant} />
            <div className="min-w-0 flex-1">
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
