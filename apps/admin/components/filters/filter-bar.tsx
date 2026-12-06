'use client';

import type { ReactElement, ReactNode } from 'react';

import { Inline } from '@atlas/ui/layout';

import { fieldInputClassName } from '../forms/shared/field-styles';
import type { FilterOption } from '../../types/filters';

export interface SearchFilterProps {
  readonly id?: string;
  readonly label?: string;
  readonly value: string;
  readonly placeholder?: string;
  readonly onValueChange: (value: string) => void;
}

export function SearchFilter({
  id = 'admin-search-filter',
  label = 'Search',
  value,
  placeholder = 'Search records',
  onValueChange,
}: SearchFilterProps): ReactElement {
  return (
    <div className="min-w-48 flex-1">
      <label className="sr-only" htmlFor={id}>
        {label}
      </label>
      <input
        className={fieldInputClassName}
        id={id}
        placeholder={placeholder}
        type="search"
        value={value}
        onChange={(event) => {
          onValueChange(event.target.value);
        }}
      />
    </div>
  );
}

export interface StatusFilterProps {
  readonly id?: string;
  readonly label?: string;
  readonly value: string | null;
  readonly options: readonly FilterOption[];
  readonly allOptionLabel?: string;
  readonly onValueChange: (value: string | null) => void;
}

export function StatusFilter({
  id = 'admin-status-filter',
  label = 'Status',
  value,
  options,
  allOptionLabel = 'All statuses',
  onValueChange,
}: StatusFilterProps): ReactElement {
  return (
    <div className="min-w-40">
      <label className="mb-2 block text-sm font-medium text-text-primary" htmlFor={id}>
        {label}
      </label>
      <select
        className={fieldInputClassName}
        id={id}
        value={value ?? ''}
        onChange={(event) => {
          onValueChange(event.target.value.length > 0 ? event.target.value : null);
        }}
      >
        <option value="">{allOptionLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export interface DateFilterProps {
  readonly fromId?: string;
  readonly toId?: string;
  readonly fromValue: string | null;
  readonly toValue: string | null;
  readonly onFromChange: (value: string | null) => void;
  readonly onToChange: (value: string | null) => void;
}

export function DateFilter({
  fromId = 'admin-date-from',
  toId = 'admin-date-to',
  fromValue,
  toValue,
  onFromChange,
  onToChange,
}: DateFilterProps): ReactElement {
  return (
    <Inline align="end" gap={3}>
      <div>
        <label className="mb-2 block text-sm font-medium text-text-primary" htmlFor={fromId}>
          From
        </label>
        <input
          className={fieldInputClassName}
          id={fromId}
          type="date"
          value={fromValue ?? ''}
          onChange={(event) => {
            onFromChange(event.target.value.length > 0 ? event.target.value : null);
          }}
        />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-text-primary" htmlFor={toId}>
          To
        </label>
        <input
          className={fieldInputClassName}
          id={toId}
          type="date"
          value={toValue ?? ''}
          onChange={(event) => {
            onToChange(event.target.value.length > 0 ? event.target.value : null);
          }}
        />
      </div>
    </Inline>
  );
}

export interface SortFilterProps {
  readonly id?: string;
  readonly label?: string;
  readonly value: string | null;
  readonly options: readonly FilterOption[];
  readonly onValueChange: (value: string | null) => void;
}

export function SortFilter({
  id = 'admin-sort-filter',
  label = 'Sort by',
  value,
  options,
  onValueChange,
}: SortFilterProps): ReactElement {
  return (
    <div className="min-w-40">
      <label className="mb-2 block text-sm font-medium text-text-primary" htmlFor={id}>
        {label}
      </label>
      <select
        className={fieldInputClassName}
        id={id}
        value={value ?? ''}
        onChange={(event) => {
          onValueChange(event.target.value.length > 0 ? event.target.value : null);
        }}
      >
        <option value="">Default order</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export interface FilterBarProps {
  readonly children: ReactNode;
}

export function FilterBar({ children }: FilterBarProps): ReactElement {
  return (
    <div
      aria-label="Table filters"
      className="rounded-lg border border-border-subtle bg-surface-primary p-4 shadow-sm"
      role="search"
    >
      <Inline align="end" className="flex-wrap" gap={4}>
        {children}
      </Inline>
    </div>
  );
}
