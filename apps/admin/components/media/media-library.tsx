'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type ReactElement } from 'react';

import { Button } from '@atlas/ui';

import { useConfirmation } from '../dialogs';
import { EmptyState } from '../feedback';
import { useToast } from '../feedback/toast';
import { FormHeader } from '../forms';
import { deleteMedia, isActionSuccess } from '../../lib/actions';
import { formatBytes } from '../../lib/media/media-rules';
import type { MediaItem } from '../../types/media';

export interface MediaLibraryProps {
  readonly items: readonly MediaItem[];
  readonly truncated: boolean;
}

const IMAGE_EXTENSIONS = /\.(png|jpe?g|webp|avif|gif)$/i;

function fileName(pathname: string): string {
  return pathname.split('/').pop() ?? pathname;
}

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(iso));
}

/** Everything uploaded to the Blob store, with where each file is used. */
export function MediaLibrary({ items, truncated }: MediaLibraryProps): ReactElement {
  const router = useRouter();
  const { confirm } = useConfirmation();
  const { showToast } = useToast();
  const [deleting, setDeleting] = useState<string | null>(null);

  async function copyUrl(url: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(url);
      showToast({ title: 'Link copied', variant: 'success' });
    } catch {
      showToast({ title: 'Could not copy the link', description: url, variant: 'error' });
    }
  }

  async function remove(item: MediaItem): Promise<void> {
    const confirmed = await confirm({
      title: 'Delete file',
      description: `Delete "${fileName(item.pathname)}"? Anyone with its link will no longer be able to open it.`,
      confirmLabel: 'Delete',
      intent: 'delete',
    });
    if (!confirmed) return;

    setDeleting(item.url);
    const result = await deleteMedia({ url: item.url });
    setDeleting(null);

    if (!isActionSuccess(result)) {
      showToast({ title: result.error.message, variant: 'error' });
      return;
    }

    showToast({ title: 'File deleted', variant: 'success' });
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-6">
      <FormHeader
        description="Files uploaded from the Profile, Experience and Projects forms. A file in use can't be deleted until it's replaced there."
        title="Media"
      />

      {items.length === 0 ? (
        <EmptyState
          description="Upload a resume, profile photo, company logo or project thumbnail from its form and it appears here."
          title="No files yet"
        />
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => {
            const inUse = item.usedBy.length > 0;
            const isImage = IMAGE_EXTENSIONS.test(item.pathname);

            return (
              <li
                key={item.url}
                className="flex flex-col overflow-hidden rounded-lg border border-border-subtle bg-surface-primary shadow-sm"
              >
                <a
                  className="flex h-36 items-center justify-center bg-surface-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-primary"
                  href={item.url}
                  rel="noreferrer"
                  target="_blank"
                >
                  {isImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img alt="" className="size-full object-contain" loading="lazy" src={item.url} />
                  ) : (
                    <span className="text-sm font-semibold uppercase tracking-wider text-text-secondary">
                      {item.pathname.split('.').pop() ?? 'File'}
                    </span>
                  )}
                  <span className="sr-only">Open {fileName(item.pathname)}</span>
                </a>

                <div className="flex flex-1 flex-col gap-3 p-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-text-primary" title={item.pathname}>
                      {fileName(item.pathname)}
                    </p>
                    <p className="mt-0.5 text-xs text-text-secondary">
                      {formatBytes(item.size)} · {formatDate(item.uploadedAt)}
                    </p>
                  </div>

                  {inUse ? (
                    <ul className="flex flex-wrap gap-1.5">
                      {item.usedBy.map((usage) => (
                        <li key={usage.label}>
                          <Link
                            className="inline-flex rounded-full bg-accent-subtle px-2 py-0.5 text-xs font-medium text-accent-primary hover:underline"
                            href={usage.href}
                          >
                            {usage.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-text-muted">Not used anywhere</p>
                  )}

                  <div className="mt-auto flex gap-2">
                    <Button size="sm" type="button" variant="secondary" onClick={() => void copyUrl(item.url)}>
                      Copy link
                    </Button>
                    <Button
                      disabled={inUse || deleting === item.url}
                      size="sm"
                      title={inUse ? 'Replace it where it is used first' : undefined}
                      type="button"
                      variant="ghost"
                      onClick={() => void remove(item)}
                    >
                      {deleting === item.url ? 'Deleting…' : 'Delete'}
                    </Button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {truncated ? (
        <p className="text-sm text-text-secondary">Showing the newest 500 files.</p>
      ) : null}
    </div>
  );
}
