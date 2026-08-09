import { z } from 'zod';

import type { PaginationMeta, PaginationParams } from '../../types/pagination';

export function parsePaginationParams(input: unknown): PaginationParams {
  return paginationParamsSchema.parse(input);
}

export function createPaginationMeta(
  params: PaginationParams,
  totalItems: number,
): PaginationMeta {
  const totalPages = Math.max(1, Math.ceil(totalItems / params.pageSize));
  const page = Math.min(params.page, totalPages);

  return {
    page,
    pageSize: params.pageSize,
    totalItems,
    totalPages,
    hasPreviousPage: page > 1,
    hasNextPage: page < totalPages,
  };
}

export function paginateItems<T>(
  items: readonly T[],
  params: PaginationParams,
): { readonly items: readonly T[]; readonly pagination: PaginationMeta } {
  const pagination = createPaginationMeta(params, items.length);
  const start = (pagination.page - 1) * pagination.pageSize;
  const end = start + pagination.pageSize;

  return {
    items: items.slice(start, end),
    pagination,
  };
}

const paginationParamsSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10),
});

export { paginationParamsSchema };
