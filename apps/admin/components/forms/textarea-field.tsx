import type { ReactElement, TextareaHTMLAttributes } from 'react';

import { cn } from '@atlas/ui';

import { FormField } from './shared/form-field';
import {
  fieldInputClassName,
  fieldInputErrorClassName,
} from './shared/field-styles';

export interface TextareaFieldProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {
  readonly id: string;
  readonly label: string;
  readonly description?: string | undefined;
  readonly error?: string | undefined;
}

export function TextareaField({
  id,
  label,
  description,
  error,
  required,
  className,
  rows = 4,
  ...rest
}: TextareaFieldProps): ReactElement {
  return (
    <FormField
      description={description}
      error={error}
      id={id}
      label={label}
      required={required}
    >
      <textarea
        aria-invalid={error ? true : undefined}
        className={cn(
          fieldInputClassName,
          'min-h-24 resize-y',
          error ? fieldInputErrorClassName : undefined,
          className,
        )}
        id={id}
        required={required}
        rows={rows}
        {...rest}
      />
    </FormField>
  );
}
