import type { ChangeEvent, ReactElement } from 'react';

import { Button, cn } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { FormField } from './shared/form-field';
import {
  fieldInputClassName,
  fieldInputErrorClassName,
} from './shared/field-styles';

export interface ImagePickerFieldProps {
  readonly id: string;
  readonly label: string;
  readonly description?: string | undefined;
  readonly error?: string | undefined;
  readonly value?: string | null;
  readonly onChange?: ((value: string) => void) | undefined;
  readonly name?: string | undefined;
  readonly required?: boolean | undefined;
}

export function ImagePickerField({
  id,
  label,
  description,
  error,
  value,
  onChange,
  name,
  required,
}: ImagePickerFieldProps): ReactElement {
  const isEditable = typeof onChange === 'function';

  function handleChange(event: ChangeEvent<HTMLInputElement>): void {
    onChange?.(event.target.value);
  }

  return (
    <FormField
      description={
        description ??
        'Paste an image URL for now. File upload will be available when the media module is connected.'
      }
      error={error}
      id={id}
      label={label}
      required={required}
    >
      <Stack gap={3}>
        <div
          aria-hidden="true"
          className="flex h-32 items-center justify-center rounded-md border border-dashed border-border-default bg-surface-secondary text-sm text-text-secondary"
        >
          {value ? 'Image URL set' : 'No image selected'}
        </div>
        <input
          aria-invalid={error ? true : undefined}
          className={cn(
            fieldInputClassName,
            error ? fieldInputErrorClassName : undefined,
          )}
          disabled={!isEditable}
          id={id}
          name={name}
          onChange={isEditable ? handleChange : undefined}
          placeholder="https://example.com/avatar.jpg"
          readOnly={!isEditable}
          required={required}
          tabIndex={isEditable ? undefined : -1}
          type="text"
          value={value ?? ''}
        />
        <Button disabled type="button" variant="secondary">
          Choose image
        </Button>
      </Stack>
    </FormField>
  );
}
