import type { ReactElement, SelectHTMLAttributes } from 'react';

import { cn } from '@atlas/ui';

import { FormField } from './shared/form-field';
import {
  fieldInputClassName,
  fieldInputErrorClassName,
} from './shared/field-styles';

export interface SelectOption {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean;
}

export interface SelectFieldProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> {
  readonly id: string;
  readonly label: string;
  readonly description?: string | undefined;
  readonly error?: string | undefined;
  readonly options: readonly SelectOption[];
  readonly placeholder?: string;
}

export function SelectField({
  id,
  label,
  description,
  error,
  required,
  options,
  placeholder,
  className,
  ...rest
}: SelectFieldProps): ReactElement {
  return (
    <FormField
      description={description}
      error={error}
      id={id}
      label={label}
      required={required}
    >
      <select
        aria-invalid={error ? true : undefined}
        className={cn(
          fieldInputClassName,
          error ? fieldInputErrorClassName : undefined,
          className,
        )}
        id={id}
        required={required}
        {...rest}
      >
        {placeholder ? (
          <option disabled value="">
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option
            disabled={option.disabled}
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>
    </FormField>
  );
}
