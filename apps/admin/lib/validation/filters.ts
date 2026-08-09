import type { FilterState } from '../../types/filters';
import { filterSchema } from './shared-schemas';

export function parseFilterState(input: unknown): FilterState {
  return filterSchema.parse(input);
}

export function createDefaultFilterState(): FilterState {
  return {
    search: '',
    status: null,
    dateFrom: null,
    dateTo: null,
    sort: null,
  };
}

export function applyFilters<T>(
  items: readonly T[],
  filters: FilterState,
  options?: {
    readonly searchableFields?: readonly (keyof T)[];
    readonly statusField?: keyof T;
    readonly dateField?: keyof T;
  },
): readonly T[] {
  let result = [...items];

  if (filters.search.trim().length > 0) {
    const query = filters.search.trim().toLowerCase();
    const fields = options?.searchableFields ?? [];

    result = result.filter((item) =>
      fields.some((field) => {
        const value = item[field];
        return (
          typeof value === 'string' && value.toLowerCase().includes(query)
        );
      }),
    );
  }

  if (filters.status && options?.statusField) {
    const statusField = options.statusField;
    result = result.filter(
      (item) => String(item[statusField]) === filters.status,
    );
  }

  if (filters.dateFrom && options?.dateField) {
    const dateField = options.dateField;
    const from = new Date(filters.dateFrom).getTime();
    result = result.filter((item) => {
      const value = item[dateField];
      if (typeof value !== 'string') {
        return true;
      }
      return new Date(value).getTime() >= from;
    });
  }

  if (filters.dateTo && options?.dateField) {
    const dateField = options.dateField;
    const to = new Date(filters.dateTo).getTime();
    result = result.filter((item) => {
      const value = item[dateField];
      if (typeof value !== 'string') {
        return true;
      }
      return new Date(value).getTime() <= to;
    });
  }

  if (filters.sort) {
    const { field, direction } = filters.sort;
    result.sort((left, right) => {
      const leftValue = left[field as keyof T];
      const rightValue = right[field as keyof T];

      if (leftValue === rightValue) {
        return 0;
      }

      if (leftValue == null) {
        return 1;
      }

      if (rightValue == null) {
        return -1;
      }

      const comparison =
        leftValue < rightValue ? -1 : leftValue > rightValue ? 1 : 0;

      return direction === 'asc' ? comparison : -comparison;
    });
  }

  return result;
}
