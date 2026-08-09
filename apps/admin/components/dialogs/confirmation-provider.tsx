'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';

export type ConfirmationIntent =
  | 'delete'
  | 'publish'
  | 'archive'
  | 'restore'
  | 'custom';

export interface ConfirmationRequest {
  readonly title: string;
  readonly description: string;
  readonly confirmLabel?: string;
  readonly cancelLabel?: string;
  readonly intent?: ConfirmationIntent;
  readonly destructive?: boolean;
}

interface PendingConfirmation extends ConfirmationRequest {
  readonly resolve: (confirmed: boolean) => void;
}

interface ConfirmationContextValue {
  readonly request: ConfirmationRequest | null;
  readonly isOpen: boolean;
  readonly confirm: (request: ConfirmationRequest) => Promise<boolean>;
  readonly accept: () => void;
  readonly cancel: () => void;
}

const ConfirmationContext = createContext<ConfirmationContextValue | null>(null);

export function ConfirmationProvider({
  children,
}: {
  readonly children: ReactNode;
}): ReactElement {
  const pendingRef = useRef<PendingConfirmation | null>(null);
  const [request, setRequest] = useState<ConfirmationRequest | null>(null);

  const confirm = useCallback((input: ConfirmationRequest): Promise<boolean> => {
    return new Promise<boolean>((resolve) => {
      pendingRef.current = {
        ...input,
        resolve,
      };
      setRequest(input);
    });
  }, []);

  const accept = useCallback(() => {
    pendingRef.current?.resolve(true);
    pendingRef.current = null;
    setRequest(null);
  }, []);

  const cancel = useCallback(() => {
    pendingRef.current?.resolve(false);
    pendingRef.current = null;
    setRequest(null);
  }, []);

  const value = useMemo(
    () => ({
      request,
      isOpen: request !== null,
      confirm,
      accept,
      cancel,
    }),
    [accept, cancel, confirm, request],
  );

  return (
    <ConfirmationContext.Provider value={value}>
      {children}
    </ConfirmationContext.Provider>
  );
}

export function useConfirmation(): ConfirmationContextValue {
  const context = useContext(ConfirmationContext);

  if (!context) {
    throw new Error('useConfirmation must be used within ConfirmationProvider.');
  }

  return context;
}
