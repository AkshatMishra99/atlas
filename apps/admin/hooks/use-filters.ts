'use client';

import { useMemo, useState } from 'react';

import { createDefaultFilterState } from '../lib/validation';
import type { FilterState } from '../types/filters';

export interface UseFiltersResult {
  readonly filters: FilterState;
  readonly setSearch: (search: string) => void;
  readonly setStatus: (status: string | null) => void;
  readonly setDateFrom: (dateFrom: string | null) => void;
  readonly setDateTo: (dateTo: string | null) => void;
  readonly setSortField: (field: string | null) => void;
  readonly resetFilters: () => void;
}

export function useFilters(
  initialState: FilterState = createDefaultFilterState(),
): UseFiltersResult {
  const [filters, setFilters] = useState<FilterState>(initialState);

  return useMemo(
    () => ({
      filters,
      setSearch: (search) => {
        setFilters((current) => ({ ...current, search }));
      },
      setStatus: (status) => {
        setFilters((current) => ({ ...current, status }));
      },
      setDateFrom: (dateFrom) => {
        setFilters((current) => ({ ...current, dateFrom }));
      },
      setDateTo: (dateTo) => {
        setFilters((current) => ({ ...current, dateTo }));
      },
      setSortField: (field) => {
        setFilters((current) => ({
          ...current,
          sort: field
            ? {
                field,
                direction: 'asc',
              }
            : null,
        }));
      },
      resetFilters: () => {
        setFilters(createDefaultFilterState());
      },
    }),
    [filters],
  );
}
