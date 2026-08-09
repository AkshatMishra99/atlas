'use client';

import type { ReactElement } from 'react';

import { cn } from '@atlas/ui';

import { FormField } from './shared/form-field';
import { fieldInputClassName } from './shared/field-styles';

export interface SwitchFieldProps {
  readonly id: string;
  readonly label: string;
  readonly description?: string | undefined;
  readonly error?: string | undefined;
  readonly checked: boolean;
  readonly disabled?: boolean;
  readonly onCheckedChange: (checked: boolean) => void;
}

export function SwitchField({
  id,
  label,
  description,
  error,
  checked,
  disabled = false,
  onCheckedChange,
}: SwitchFieldProps): ReactElement {
  return (
    <FormField
      description={description}
      error={error}
      id={id}
      label={label}
    >
      <button
        aria-checked={checked}
        aria-labelledby={`${id}-label`}
        className={cn(
          'relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border border-border-default transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary disabled:cursor-not-allowed disabled:opacity-60',
          checked ? 'bg-accent-primary' : 'bg-surface-secondary',
        )}
        disabled={disabled}
        id={id}
        role="switch"
        type="button"
        onClick={() => {
          onCheckedChange(!checked);
        }}
      >
        <span className="sr-only">{label}</span>
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none inline-block size-5 translate-y-0 rounded-full bg-background-primary shadow-sm transition-transform',
            checked ? 'translate-x-5' : 'translate-x-0.5',
          )}
        />
      </button>
      <span className="sr-only" id={`${id}-label`}>
        {label}
      </span>
    </FormField>
  );
}
