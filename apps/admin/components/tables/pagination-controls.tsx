'use client';

import type { ReactElement } from 'react';

import { Button } from '@atlas/ui';
import { Inline, Stack } from '@atlas/ui/layout';

import type { PaginationMeta } from '../../types/pagination';

export interface PaginationControlsProps {
  readonly pagination: PaginationMeta;
  readonly onPageChange: (page: number) => void;
  readonly onPageSizeChange?: (pageSize: number) => void;
  readonly pageSizeOptions?: readonly number[];
}

export function PaginationControls({
  pagination,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 20, 50],
}: PaginationControlsProps): ReactElement {
  const start =
    pagination.totalItems === 0
      ? 0
      : (pagination.page - 1) * pagination.pageSize + 1;
  const end = Math.min(
    pagination.page * pagination.pageSize,
    pagination.totalItems,
  );

  return (
    <Stack
      align="center"
      className="border-t border-border-subtle pt-4"
      gap={4}
    >
      <Inline align="center" className="w-full" justify="between">
        <p className="text-sm text-text-secondary">
          Showing {start}–{end} of {pagination.totalItems}
        </p>

        <Inline align="center" aria-label="Pagination" gap={2} role="navigation">
          <Button
            disabled={!pagination.hasPreviousPage}
            size="sm"
            type="button"
            variant="secondary"
            onClick={() => {
              onPageChange(pagination.page - 1);
            }}
          >
            Previous
          </Button>
          <span className="px-2 text-sm text-text-secondary">
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <Button
            disabled={!pagination.hasNextPage}
            size="sm"
            type="button"
            variant="secondary"
            onClick={() => {
              onPageChange(pagination.page + 1);
            }}
          >
            Next
          </Button>
        </Inline>
      </Inline>

      {onPageSizeChange ? (
        <label className="text-sm text-text-secondary">
          Rows per page{' '}
          <select
            className="ml-2 rounded-md border border-border-default bg-surface-primary px-2 py-1 text-sm text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary"
            value={pagination.pageSize}
            onChange={(event) => {
              onPageSizeChange(Number(event.target.value));
            }}
          >
            {pageSizeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      ) : null}
    </Stack>
  );
}
