import { z } from 'zod';

export const slugSchema = z
  .string()
  .min(1, 'Slug is required')
  .max(120, 'Slug must be 120 characters or fewer')
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    'Slug must use lowercase letters, numbers, and hyphens',
  );

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce
    .number()
    .int()
    .min(1)
    .max(100)
    .default(10),
});

export const sortDirectionSchema = z.enum(['asc', 'desc']);

export const sortSchema = z.object({
  field: z.string().min(1, 'Sort field is required'),
  direction: sortDirectionSchema.default('asc'),
});

export const filterSchema = z.object({
  search: z.string().default(''),
  status: z.string().nullable().default(null),
  dateFrom: z.string().nullable().default(null),
  dateTo: z.string().nullable().default(null),
  sort: sortSchema.nullable().default(null),
});

export const idParamSchema = z.object({
  id: z.string().min(1, 'ID is required'),
});

export function createSlugFromTitle(title: string): string {
  return title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}
