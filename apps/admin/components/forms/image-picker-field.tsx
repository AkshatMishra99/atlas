import type { ReactElement } from 'react';

import { Button } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { FormField } from './shared/form-field';
import { fieldInputClassName } from './shared/field-styles';

export interface ImagePickerFieldProps {
  readonly id: string;
  readonly label: string;
  readonly description?: string | undefined;
  readonly error?: string | undefined;
  readonly value?: string | null;
}

export function ImagePickerField({
  id,
  label,
  description,
  error,
  value,
}: ImagePickerFieldProps): ReactElement {
  return (
    <FormField
      description={
        description ??
        'Image upload will be available when the media module is connected.'
      }
      error={error}
      id={id}
      label={label}
    >
      <Stack gap={3}>
        <div
          aria-hidden="true"
          className="flex h-32 items-center justify-center rounded-md border border-dashed border-border-default bg-surface-secondary text-sm text-text-secondary"
        >
          {value ? 'Preview placeholder' : 'No image selected'}
        </div>
        <input
          aria-hidden="true"
          className={fieldInputClassName}
          disabled
          id={id}
          readOnly
          tabIndex={-1}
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
