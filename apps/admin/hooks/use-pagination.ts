'use client';

import { useMemo, useState } from 'react';

import { createPaginationMeta } from '../lib/validation';
import type { PaginationMeta, PaginationParams } from '../types/pagination';

export interface UsePaginationOptions {
  readonly initialPage?: number;
  readonly initialPageSize?: number;
  readonly totalItems: number;
}

export interface UsePaginationResult {
  readonly params: PaginationParams;
  readonly pagination: PaginationMeta;
  readonly setPage: (page: number) => void;
  readonly setPageSize: (pageSize: number) => void;
}

export function usePagination({
  initialPage = 1,
  initialPageSize = 10,
  totalItems,
}: UsePaginationOptions): UsePaginationResult {
  const [params, setParams] = useState<PaginationParams>({
    page: initialPage,
    pageSize: initialPageSize,
  });

  const pagination = useMemo(
    () => createPaginationMeta(params, totalItems),
    [params, totalItems],
  );

  return {
    params,
    pagination,
    setPage: (page) => {
      setParams((current) => ({ ...current, page }));
    },
    setPageSize: (pageSize) => {
      setParams({ page: 1, pageSize });
    },
  };
}
