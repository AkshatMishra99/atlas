'use client';

import { useEffect, useState, type ReactElement } from 'react';

import { cn } from '@atlas/ui';
import { Inline } from '@atlas/ui/layout';

import { createSlugFromTitle } from '../../lib/validation';
import { FormField } from './shared/form-field';
import {
  fieldInputClassName,
  fieldInputErrorClassName,
} from './shared/field-styles';

export interface SlugFieldProps {
  readonly id: string;
  readonly label?: string;
  readonly description?: string | undefined;
  readonly error?: string | undefined;
  readonly value: string;
  readonly sourceValue?: string;
  readonly disabled?: boolean;
  readonly onValueChange: (value: string) => void;
}

export function SlugField({
  id,
  label = 'Slug',
  description = 'URL-friendly identifier. Auto-generated from the title unless edited.',
  error,
  value,
  sourceValue,
  disabled = false,
  onValueChange,
}: SlugFieldProps): ReactElement {
  const [isManual, setIsManual] = useState(false);

  useEffect(() => {
    if (isManual || !sourceValue) {
      return;
    }

    onValueChange(createSlugFromTitle(sourceValue));
  }, [isManual, onValueChange, sourceValue]);

  return (
    <FormField description={description} error={error} id={id} label={label}>
      <Inline align="center" gap={3}>
        <input
          aria-invalid={error ? true : undefined}
          className={cn(
            fieldInputClassName,
            error ? fieldInputErrorClassName : undefined,
          )}
          disabled={disabled}
          id={id}
          value={value}
          onChange={(event) => {
            setIsManual(true);
            onValueChange(event.target.value);
          }}
        />
        <button
          className="shrink-0 text-sm font-medium text-accent-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary"
          disabled={disabled || !sourceValue}
          type="button"
          onClick={() => {
            setIsManual(false);
            if (sourceValue) {
              onValueChange(createSlugFromTitle(sourceValue));
            }
          }}
        >
          Regenerate
        </button>
      </Inline>
    </FormField>
  );
}
