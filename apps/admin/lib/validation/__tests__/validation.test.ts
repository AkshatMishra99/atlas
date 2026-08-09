import { describe, expect, it } from 'vitest';

import {
  applyFilters,
  createPaginationMeta,
  createSlugFromTitle,
  paginateItems,
} from '../../validation';

describe('createSlugFromTitle', () => {
  it('generates a URL-safe slug', () => {
    expect(createSlugFromTitle('Hello World!')).toBe('hello-world');
  });
});

describe('pagination helpers', () => {
  it('creates pagination metadata', () => {
    const meta = createPaginationMeta({ page: 2, pageSize: 10 }, 25);

    expect(meta.totalPages).toBe(3);
    expect(meta.hasPreviousPage).toBe(true);
    expect(meta.hasNextPage).toBe(true);
  });

  it('paginates items', () => {
    const result = paginateItems(['a', 'b', 'c', 'd', 'e'], {
      page: 2,
      pageSize: 2,
    });

    expect(result.items).toEqual(['c', 'd']);
    expect(result.pagination.page).toBe(2);
  });
});

describe('applyFilters', () => {
  const items = [
    { title: 'Alpha', status: 'draft', updatedAt: '2026-07-01' },
    { title: 'Beta', status: 'published', updatedAt: '2026-07-10' },
  ];

  it('filters by search query', () => {
    const filtered = applyFilters(
      items,
      {
        search: 'beta',
        status: null,
        dateFrom: null,
        dateTo: null,
        sort: null,
      },
      { searchableFields: ['title'] },
    );

    expect(filtered).toHaveLength(1);
    expect(filtered[0]?.title).toBe('Beta');
  });

  it('filters by status', () => {
    const filtered = applyFilters(
      items,
      {
        search: '',
        status: 'published',
        dateFrom: null,
        dateTo: null,
        sort: null,
      },
      { statusField: 'status' },
    );

    expect(filtered).toHaveLength(1);
    expect(filtered[0]?.status).toBe('published');
  });
});
