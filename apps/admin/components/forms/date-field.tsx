import type { InputHTMLAttributes, ReactElement } from 'react';

import { cn } from '@atlas/ui';

import { FormField } from './shared/form-field';
import {
  fieldInputClassName,
  fieldInputErrorClassName,
} from './shared/field-styles';

export interface DateFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'type'> {
  readonly id: string;
  readonly label: string;
  readonly description?: string | undefined;
  readonly error?: string | undefined;
}

export function DateField({
  id,
  label,
  description,
  error,
  required,
  className,
  ...rest
}: DateFieldProps): ReactElement {
  return (
    <FormField
      description={description}
      error={error}
      id={id}
      label={label}
      required={required}
    >
      <input
        aria-invalid={error ? true : undefined}
        className={cn(
          fieldInputClassName,
          error ? fieldInputErrorClassName : undefined,
          className,
        )}
        id={id}
        required={required}
        type="date"
        {...rest}
      />
    </FormField>
  );
}
