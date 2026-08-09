export type SortDirection = 'asc' | 'desc';

export interface SortState {
  readonly field: string;
  readonly direction: SortDirection;
}

export interface FilterState {
  readonly search: string;
  readonly status: string | null;
  readonly dateFrom: string | null;
  readonly dateTo: string | null;
  readonly sort: SortState | null;
}

export interface FilterOption {
  readonly value: string;
  readonly label: string;
}
