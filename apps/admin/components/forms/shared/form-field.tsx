import type { ReactElement, ReactNode } from 'react';

import { Stack } from '@atlas/ui/layout';

export interface FormFieldProps {
  readonly id: string;
  readonly label: string;
  readonly description?: string | undefined;
  readonly error?: string | undefined;
  readonly required?: boolean | undefined;
  readonly children: ReactNode;
  readonly className?: string | undefined;
}

export function FormField({
  id,
  label,
  description,
  error,
  required = false,
  children,
  className,
}: FormFieldProps): ReactElement {
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy =
    [descriptionId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <Stack {...(className ? { className } : {})} gap={2}>
      <label className="text-sm font-medium text-text-primary" htmlFor={id}>
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-1 text-danger">
            *
          </span>
        ) : null}
      </label>

      {description ? (
        <p className="text-xs text-text-secondary" id={descriptionId}>
          {description}
        </p>
      ) : null}

      <div aria-describedby={describedBy}>{children}</div>

      {error ? (
        <p className="text-xs text-danger" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </Stack>
  );
}
