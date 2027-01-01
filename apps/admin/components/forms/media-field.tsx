'use client';

import { upload } from '@vercel/blob/client';
import { useRef, useState, type ChangeEvent, type ReactElement } from 'react';

import { Button, cn } from '@atlas/ui';

import { FormField } from './shared/form-field';
import { fieldInputClassName, fieldInputErrorClassName } from './shared/field-styles';
import {
  MEDIA_RULES,
  checkMediaFile,
  toSafeFileName,
  type MediaKind,
} from '../../lib/media/media-rules';

export interface MediaFieldProps {
  readonly id: string;
  readonly label: string;
  readonly kind: MediaKind;
  /** Sub-folder in the Blob store, e.g. "projects" → images/projects/… */
  readonly folder: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly description?: string | undefined;
  readonly error?: string | undefined;
  readonly name?: string | undefined;
  readonly required?: boolean | undefined;
  readonly placeholder?: string | undefined;
}

function fileNameOf(url: string): string {
  const last = url.split('?')[0]?.split('/').pop() ?? url;
  return decodeURIComponent(last) || url;
}

/**
 * Upload a file to Vercel Blob, or paste a URL. The stored value is always a URL.
 */
export function MediaField({
  id,
  label,
  kind,
  folder,
  value,
  onChange,
  description,
  error,
  name,
  required,
  placeholder,
}: MediaFieldProps): ReactElement {
  const rule = MEDIA_RULES[kind];
  const inputRef = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [previewFailed, setPreviewFailed] = useState(false);

  const isUploading = progress !== null;
  const noun = kind === 'image' ? 'image' : 'PDF';

  async function handleFile(event: ChangeEvent<HTMLInputElement>): Promise<void> {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const problem = checkMediaFile(kind, file);
    if (problem) {
      setUploadError(problem);
      return;
    }

    setUploadError(null);
    setProgress(0);

    try {
      const blob = await upload(`${rule.folder}${folder}/${toSafeFileName(file.name)}`, file, {
        access: 'public',
        handleUploadUrl: '/api/media/upload',
        clientPayload: kind,
        contentType: file.type,
        onUploadProgress: ({ percentage }) => setProgress(Math.round(percentage)),
      });
      setPreviewFailed(false);
      onChange(blob.url);
    } catch (uploadFailure) {
      const message = uploadFailure instanceof Error ? uploadFailure.message : '';
      setUploadError(
        /private store/i.test(message)
          ? 'Upload failed: the Blob store is private. Use the token of a store with public access.'
          : message
            ? `Upload failed: ${message}`
            : 'Upload failed. Try again.',
      );
    } finally {
      setProgress(null);
    }
  }

  return (
    <FormField
      description={description ? `${description} ${rule.label}.` : `${rule.label}.`}
      error={error ?? uploadError ?? undefined}
      id={id}
      label={label}
      required={required}
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-3 rounded-md border border-dashed border-border-default bg-surface-secondary p-3 sm:flex-row sm:items-center">
          <div className="flex h-24 w-full shrink-0 items-center justify-center overflow-hidden rounded-md bg-surface-primary sm:w-36">
            {value && kind === 'image' && !previewFailed ? (
              // Plain <img>: previews of arbitrary pasted URLs, not optimised site images.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt=""
                className="size-full object-contain"
                src={value}
                onError={() => setPreviewFailed(true)}
              />
            ) : value ? (
              <span className="px-3 text-center text-xs font-medium uppercase tracking-wider text-text-secondary">
                {kind === 'document' ? 'PDF' : 'No preview'}
              </span>
            ) : (
              <span className="text-xs text-text-muted">No {noun}</span>
            )}
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-2">
            {value ? (
              <a
                className="truncate text-sm text-accent-primary underline-offset-4 hover:underline"
                href={value}
                rel="noreferrer"
                target="_blank"
              >
                {fileNameOf(value)}
              </a>
            ) : (
              <p className="text-sm text-text-secondary">Upload a file or paste a URL below.</p>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={inputRef}
                accept={rule.accept}
                className="sr-only"
                disabled={isUploading}
                tabIndex={-1}
                type="file"
                onChange={(event) => void handleFile(event)}
              />
              <Button
                disabled={isUploading}
                size="sm"
                type="button"
                variant="secondary"
                onClick={() => inputRef.current?.click()}
              >
                {isUploading ? `Uploading… ${progress}%` : value ? `Replace ${noun}` : `Upload ${noun}`}
              </Button>
              {value && !isUploading ? (
                <Button size="sm" type="button" variant="ghost" onClick={() => onChange('')}>
                  Remove
                </Button>
              ) : null}
            </div>

            {isUploading ? (
              <div
                aria-label={`Uploading ${noun}`}
                aria-valuemax={100}
                aria-valuemin={0}
                aria-valuenow={progress}
                className="h-1 overflow-hidden rounded-full bg-border-subtle"
                role="progressbar"
              >
                <div
                  className="h-full bg-accent-solid transition-[width] duration-fast motion-reduce:transition-none"
                  style={{ width: `${progress}%` }}
                />
              </div>
            ) : null}
          </div>
        </div>

        <input
          aria-invalid={error ? true : undefined}
          className={cn(fieldInputClassName, error ? fieldInputErrorClassName : undefined)}
          disabled={isUploading}
          id={id}
          name={name}
          placeholder={placeholder ?? 'https://'}
          required={required}
          type="text"
          value={value}
          onChange={(event) => {
            setPreviewFailed(false);
            onChange(event.target.value);
          }}
        />
      </div>
    </FormField>
  );
}
