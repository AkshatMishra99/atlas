import type { ReactNode } from 'react';

export interface AdminTableColumn<T> {
  readonly id: string;
  readonly header: string;
  readonly sortable?: boolean;
  readonly className?: string;
  readonly cell: (row: T) => ReactNode;
  readonly sortValue?: (row: T) => string | number;
}

export interface AdminTableAction<T> {
  readonly id: string;
  readonly label: string;
  readonly destructive?: boolean;
  readonly onAction: (row: T) => void;
}

export interface AdminTableSort {
  readonly columnId: string;
  readonly direction: 'asc' | 'desc';
}
