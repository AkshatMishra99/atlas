'use client';

import { useEffect, useId, type ReactElement } from 'react';

import { Button } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { useConfirmation } from './confirmation-provider';

export function ConfirmationDialog(): ReactElement | null {
  const { request, isOpen, accept, cancel } = useConfirmation();
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key === 'Escape') {
        cancel();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [cancel, isOpen]);

  if (!isOpen || !request) {
    return null;
  }

  const confirmLabel = request.confirmLabel ?? 'Confirm';
  const cancelLabel = request.cancelLabel ?? 'Cancel';
  const destructive = request.destructive ?? request.intent === 'delete';

  return (
    <div
      aria-labelledby={titleId}
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      role="alertdialog"
    >
      <button
        aria-label="Close dialog backdrop"
        className="absolute inset-0 bg-background-primary/60 backdrop-blur-sm"
        type="button"
        onClick={cancel}
      />
      <div className="relative z-10 w-full max-w-md rounded-lg border border-border-subtle bg-surface-primary p-6 shadow-lg">
        <Stack gap={4}>
          <Stack gap={2}>
            <h2 className="text-lg font-semibold text-text-primary" id={titleId}>
              {request.title}
            </h2>
            <p className="text-sm text-text-secondary" id={descriptionId}>
              {request.description}
            </p>
          </Stack>
          <div className="flex justify-end gap-3">
            <Button autoFocus type="button" variant="secondary" onClick={cancel}>
              {cancelLabel}
            </Button>
            <Button
              type="button"
              variant={destructive ? 'destructive' : 'primary'}
              onClick={accept}
            >
              {confirmLabel}
            </Button>
          </div>
        </Stack>
      </div>
    </div>
  );
}
