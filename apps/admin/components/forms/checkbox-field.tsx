import type { InputHTMLAttributes, ReactElement } from 'react';

import { cn } from '@atlas/ui';
import { Inline } from '@atlas/ui/layout';

import { fieldErrorClassName } from './shared/field-styles';

export interface CheckboxFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'type'> {
  readonly id: string;
  readonly label: string;
  readonly description?: string | undefined;
  readonly error?: string | undefined;
}

export function CheckboxField({
  id,
  label,
  description,
  error,
  className,
  ...rest
}: CheckboxFieldProps): ReactElement {
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className="space-y-2">
      <Inline align="start" gap={3}>
        <input
          aria-describedby={
            [descriptionId, errorId].filter(Boolean).join(' ') || undefined
          }
          aria-invalid={error ? true : undefined}
          className={cn(
            'mt-0.5 size-4 rounded border border-border-default text-accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary',
            className,
          )}
          id={id}
          type="checkbox"
          {...rest}
        />
        <div>
          <label className="text-sm font-medium text-text-primary" htmlFor={id}>
            {label}
          </label>
          {description ? (
            <p className="mt-1 text-xs text-text-secondary" id={descriptionId}>
              {description}
            </p>
          ) : null}
        </div>
      </Inline>
      {error ? (
        <p className={fieldErrorClassName} id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
