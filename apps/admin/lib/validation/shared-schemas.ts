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

/**
 * A list typed into a textarea. `lines` splits on new lines (sentences may
 * contain commas); `commas` splits on commas and new lines (short tags).
 * Empty entries are dropped; a missing value is an empty list.
 */
export function textListSchema(
  label: string,
  options: { readonly split: 'lines' | 'commas'; readonly maxItems: number; readonly maxLength: number },
) {
  return z
    .union([z.array(z.string()), z.string()])
    .optional()
    .transform((value, ctx): readonly string[] => {
      if (value === undefined) {
        return [];
      }

      const pattern = options.split === 'lines' ? /\r?\n/ : /[,\r\n]/;
      const items = (Array.isArray(value) ? value : value.split(pattern))
        .map((item) => item.trim())
        .filter((item) => item.length > 0);

      if (items.length > options.maxItems) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `${label} must include ${options.maxItems} items or fewer`,
        });
        return z.NEVER;
      }

      if (items.some((item) => item.length > options.maxLength)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Each entry in ${label.toLowerCase()} must be ${options.maxLength} characters or fewer`,
        });
        return z.NEVER;
      }

      return items;
    });
}
