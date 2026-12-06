'use client';

import { useMemo, useState, type ReactElement } from 'react';

import { cn } from '@atlas/ui';
import { Inline } from '@atlas/ui/layout';

import { EmptyState } from '../feedback/empty-state';
import { SkeletonTable } from '../loading/skeleton-table';
import type {
  AdminTableAction,
  AdminTableColumn,
  AdminTableSort,
} from '../../types/table';

export interface AdminTableProps<T extends { readonly id: string }> {
  readonly caption: string;
  readonly columns: readonly AdminTableColumn<T>[];
  readonly rows: readonly T[];
  readonly actions?: readonly AdminTableAction<T>[];
  readonly loading?: boolean;
  readonly emptyTitle?: string;
  readonly emptyDescription?: string;
  readonly sort?: AdminTableSort | null;
  readonly onSortChange?: (sort: AdminTableSort | null) => void;
}

function getNextSort(
  current: AdminTableSort | null | undefined,
  columnId: string,
): AdminTableSort | null {
  if (!current || current.columnId !== columnId) {
    return { columnId, direction: 'asc' };
  }

  if (current.direction === 'asc') {
    return { columnId, direction: 'desc' };
  }

  return null;
}

export function AdminTable<T extends { readonly id: string }>({
  caption,
  columns,
  rows,
  actions = [],
  loading = false,
  emptyTitle = 'No records found',
  emptyDescription = 'Try adjusting your filters or create a new record.',
  sort,
  onSortChange,
}: AdminTableProps<T>): ReactElement {
  const [focusedRowId, setFocusedRowId] = useState<string | null>(null);

  const sortedRows = useMemo(() => {
    if (!sort) {
      return rows;
    }

    const column = columns.find((entry) => entry.id === sort.columnId);
    if (!column) {
      return rows;
    }

    return [...rows].sort((left, right) => {
      const getValue = column.sortValue ?? ((row: T) => String(column.cell(row) ?? ''));
      const leftValue = getValue(left);
      const rightValue = getValue(right);
      const comparison =
        leftValue < rightValue ? -1 : leftValue > rightValue ? 1 : 0;

      return sort.direction === 'asc' ? comparison : -comparison;
    });
  }, [columns, rows, sort]);

  if (loading) {
    return <SkeletonTable columns={columns.length + (actions.length ? 1 : 0)} />;
  }

  if (sortedRows.length === 0) {
    return (
      <EmptyState description={emptyDescription} title={emptyTitle} />
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border-subtle bg-surface-primary shadow-sm">
      <table className="min-w-full border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="border-b border-border-subtle bg-surface-secondary">
          <tr>
            {columns.map((column) => {
              const isSorted = sort?.columnId === column.id;
              const sortLabel = isSorted
                ? sort.direction === 'asc'
                  ? 'sorted ascending'
                  : 'sorted descending'
                : undefined;

              return (
                <th
                  className={cn(
                    'h-10 px-4 text-xs font-medium text-text-muted',
                    column.className,
                  )}
                  key={column.id}
                  scope="col"
                >
                  {column.sortable && onSortChange ? (
                    <button
                      aria-label={
                        sortLabel
                          ? `${column.header}, ${sortLabel}`
                          : `Sort by ${column.header}`
                      }
                      className="inline-flex items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary"
                      type="button"
                      onClick={() => {
                        onSortChange(getNextSort(sort, column.id));
                      }}
                    >
                      <span>{column.header}</span>
                      <span aria-hidden="true" className="text-xs">
                        {isSorted ? (sort.direction === 'asc' ? '↑' : '↓') : '↕'}
                      </span>
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              );
            })}
            {actions.length > 0 ? (
              <th className="h-10 px-4 text-xs font-medium text-text-muted" scope="col">
                Actions
              </th>
            ) : null}
          </tr>
        </thead>
        <tbody>
          {sortedRows.map((row) => (
            <tr
              className={cn(
                'border-t border-border-subtle transition-colors duration-fast first:border-t-0 hover:bg-surface-hover/60 motion-reduce:transition-none',
                focusedRowId === row.id ? 'bg-surface-secondary' : undefined,
              )}
              key={row.id}
              onFocus={() => {
                setFocusedRowId(row.id);
              }}
            >
              {columns.map((column) => (
                <td
                  className={cn('px-4 py-3 text-text-primary', column.className)}
                  key={`${row.id}-${column.id}`}
                >
                  {column.cell(row)}
                </td>
              ))}
              {actions.length > 0 ? (
                <td className="px-4 py-3">
                  <Inline gap={2}>
                    {actions.map((action) => (
                      <button
                        className={cn(
                          'rounded-md px-2 py-1 text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary',
                          action.destructive
                            ? 'text-danger'
                            : 'text-accent-primary',
                        )}
                        key={action.id}
                        type="button"
                        onClick={() => {
                          action.onAction(row);
                        }}
                      >
                        {action.label}
                      </button>
                    ))}
                  </Inline>
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
