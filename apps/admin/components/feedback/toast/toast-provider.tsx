'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';

export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export interface ToastInput {
  readonly title: string;
  readonly description?: string | undefined;
  readonly variant?: ToastVariant | undefined;
  readonly durationMs?: number | undefined;
}

export interface ToastRecord extends ToastInput {
  readonly id: string;
  readonly variant: ToastVariant;
}

interface ToastContextValue {
  readonly toasts: readonly ToastRecord[];
  readonly showToast: (input: ToastInput) => string;
  readonly dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const DEFAULT_DURATION_MS = 5000;

export function ToastProvider({
  children,
}: {
  readonly children: ReactNode;
}): ReactElement {
  const [toasts, setToasts] = useState<readonly ToastRecord[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (input: ToastInput): string => {
      const id = crypto.randomUUID();
      const toast: ToastRecord = {
        id,
        title: input.title,
        variant: input.variant ?? 'info',
        durationMs: input.durationMs ?? DEFAULT_DURATION_MS,
        ...(input.description ? { description: input.description } : {}),
      };

      setToasts((current) => [...current, toast]);

      window.setTimeout(() => {
        dismissToast(id);
      }, toast.durationMs);

      return id;
    },
    [dismissToast],
  );

  const value = useMemo(
    () => ({
      toasts,
      showToast,
      dismissToast,
    }),
    [dismissToast, showToast, toasts],
  );

  return (
    <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast must be used within ToastProvider.');
  }

  return context;
}

export function showToastFromResult(
  showToast: ToastContextValue['showToast'],
  input: {
    readonly success: boolean;
    readonly successMessage: string;
    readonly errorMessage: string;
  },
): void {
  if (input.success) {
    showToast({
      title: input.successMessage,
      variant: 'success',
    });
    return;
  }

  showToast({
    title: input.errorMessage,
    variant: 'error',
  });
}
