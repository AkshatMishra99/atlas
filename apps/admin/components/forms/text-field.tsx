import type { InputHTMLAttributes, ReactElement } from 'react';

import { cn } from '@atlas/ui';

import { FormField } from './shared/form-field';
import {
  fieldInputClassName,
  fieldInputErrorClassName,
} from './shared/field-styles';

export interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  readonly id: string;
  readonly label: string;
  readonly description?: string | undefined;
  readonly error?: string | undefined;
}

export function TextField({
  id,
  label,
  description,
  error,
  required,
  className,
  ...rest
}: TextFieldProps): ReactElement {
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
        {...rest}
      />
    </FormField>
  );
}
