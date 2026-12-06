import { z } from 'zod';

import { SKILL_CATEGORIES, SKILL_LEVELS } from '../../types/skill';
import { slugSchema } from './shared-schemas';

const requiredText = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .max(max, `${label} must be ${max} characters or fewer`);

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Must be ${max} characters or fewer`)
    .nullable()
    .optional()
    .transform((value): string | null => {
      if (value === undefined || value === null || value.length === 0) {
        return null;
      }

      return value;
    });

const optionalInt = (label: string, min: number, max: number) =>
  z
    .union([z.string(), z.number(), z.null(), z.undefined()])
    .transform((value, ctx): number | null => {
      if (value === undefined || value === null || value === '') {
        return null;
      }

      const parsed = typeof value === 'number' ? value : Number(value);

      if (!Number.isFinite(parsed) || !Number.isInteger(parsed)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `${label} must be a whole number`,
        });
        return z.NEVER;
      }

      if (parsed < min) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `${label} must be ${min} or greater`,
        });
        return z.NEVER;
      }

      if (parsed > max) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `${label} must be ${max} or fewer`,
        });
        return z.NEVER;
      }

      return parsed;
    });

const skillFieldsSchema = z.object({
  name: requiredText('Name', 160),
  slug: slugSchema,
  category: z.enum(SKILL_CATEGORIES, {
    errorMap: () => ({ message: 'Select a valid category' }),
  }),
  description: optionalText(500),
  level: z.enum(SKILL_LEVELS, {
    errorMap: () => ({ message: 'Select a valid level' }),
  }),
  featured: z.boolean(),
  featuredOrder: optionalInt('Featured order', 0, 10_000),
  published: z.boolean(),
  displayOrder: z.coerce
    .number({ invalid_type_error: 'Display order must be a number' })
    .int('Display order must be a whole number')
    .min(0, 'Display order must be 0 or greater')
    .max(10_000, 'Display order must be 10000 or fewer'),
});

function refineFeaturedOrder(
  data: {
    readonly featured: boolean;
    readonly featuredOrder: number | null;
  },
  ctx: z.RefinementCtx,
): void {
  if (data.featured && data.featuredOrder === null) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Featured order is required when the skill is featured',
      path: ['featuredOrder'],
    });
  }

  if (!data.featured && data.featuredOrder !== null) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Featured order must be empty unless the skill is featured',
      path: ['featuredOrder'],
    });
  }
}

export const getSkillsSchema = z.object({});

export const getSkillSchema = z.object({
  id: z.string().uuid('Invalid skill ID'),
});

export const deleteSkillSchema = z.object({
  id: z.string().uuid('Invalid skill ID'),
});

export const reorderSkillSchema = z.object({
  id: z.string().uuid('Invalid skill ID'),
  displayOrder: z.coerce
    .number({ invalid_type_error: 'Display order must be a number' })
    .int('Display order must be a whole number')
    .min(0, 'Display order must be 0 or greater')
    .max(10_000, 'Display order must be 10000 or fewer'),
});

export const createSkillSchema = skillFieldsSchema.superRefine(refineFeaturedOrder);

export const updateSkillSchema = skillFieldsSchema
  .extend({
    id: z.string().uuid('Invalid skill ID'),
  })
  .superRefine(refineFeaturedOrder);

export type GetSkillsInput = z.infer<typeof getSkillsSchema>;
export type GetSkillInput = z.infer<typeof getSkillSchema>;
export type DeleteSkillInput = z.infer<typeof deleteSkillSchema>;
export type ReorderSkillInput = z.infer<typeof reorderSkillSchema>;
export type CreateSkillFormInput = z.infer<typeof createSkillSchema>;
export type UpdateSkillFormInput = z.infer<typeof updateSkillSchema>;
