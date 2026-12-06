import { z } from 'zod';

import { PROJECT_STATUSES } from '../../types/project';
import { optionalResourceUrlSchema } from './profile';
import { slugSchema, textListSchema } from './shared-schemas';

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

const stringListSchema = (label: string) =>
  z
    .union([z.array(z.string()), z.string()])
    .transform((value, ctx): readonly string[] => {
      const items = (Array.isArray(value) ? value : value.split(','))
        .map((item) => item.trim())
        .filter((item) => item.length > 0);

      if (items.length > 40) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `${label} must include 40 items or fewer`,
        });
        return z.NEVER;
      }

      const tooLong = items.find((item) => item.length > 80);

      if (tooLong) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Each ${label.toLowerCase()} item must be 80 characters or fewer`,
        });
        return z.NEVER;
      }

      return items;
    });

const projectFieldsSchema = z.object({
  title: requiredText('Title', 160),
  slug: slugSchema,
  description: requiredText('Description', 5000),
  problem: requiredText('Problem', 5000),
  solution: requiredText('Solution', 5000),
  businessImpact: requiredText('Business impact', 5000),
  architecture: optionalText(5000),
  role: optionalText(160),
  teamSize: optionalInt('Team size', 1, 1000),
  duration: optionalText(80),
  repositoryUrl: optionalResourceUrlSchema,
  demoUrl: optionalResourceUrlSchema,
  thumbnail: optionalResourceUrlSchema,
  techStack: stringListSchema('Technologies'),
  highlights: textListSchema('Highlights', { split: 'lines', maxItems: 12, maxLength: 400 }),
  status: z.enum(PROJECT_STATUSES, {
    errorMap: () => ({ message: 'Select a valid status' }),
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
  if (!data.featured && data.featuredOrder !== null) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Featured order must be empty unless the project is featured',
      path: ['featuredOrder'],
    });
  }
}

export const getProjectsSchema = z.object({});

export const getProjectSchema = z.object({
  id: z.string().uuid('Invalid project ID'),
});

export const deleteProjectSchema = z.object({
  id: z.string().uuid('Invalid project ID'),
});

export const createProjectSchema =
  projectFieldsSchema.superRefine(refineFeaturedOrder);

export const updateProjectSchema = projectFieldsSchema
  .extend({
    id: z.string().uuid('Invalid project ID'),
  })
  .superRefine(refineFeaturedOrder);

export type GetProjectsInput = z.infer<typeof getProjectsSchema>;
export type GetProjectInput = z.infer<typeof getProjectSchema>;
export type DeleteProjectInput = z.infer<typeof deleteProjectSchema>;
export type CreateProjectFormInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectFormInput = z.infer<typeof updateProjectSchema>;
