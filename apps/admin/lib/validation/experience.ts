import { z } from 'zod';

import { EXPERIENCE_EMPLOYMENT_TYPES } from '../../types/experience';
import { optionalResourceUrlSchema } from './profile';
import { textListSchema } from './shared-schemas';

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

const isoDateStringSchema = z
  .string()
  .trim()
  .min(1, 'Date is required')
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Enter a valid date')
  .refine((value) => {
    const parsed = new Date(`${value}T00:00:00.000Z`);
    return (
      !Number.isNaN(parsed.getTime()) &&
      parsed.toISOString().slice(0, 10) === value
    );
  }, 'Enter a valid date');

const optionalIsoDateSchema = z
  .string()
  .trim()
  .nullable()
  .optional()
  .transform((value, ctx): string | null => {
    if (value === undefined || value === null || value.length === 0) {
      return null;
    }

    const parsed = isoDateStringSchema.safeParse(value);

    if (!parsed.success) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: parsed.error.issues[0]?.message ?? 'Enter a valid date',
      });
      return z.NEVER;
    }

    return parsed.data;
  });

const technologiesSchema = z
  .union([z.array(z.string()), z.string()])
  .transform((value, ctx): readonly string[] => {
    const items = (Array.isArray(value) ? value : value.split(','))
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    if (items.length > 40) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Technologies must include 40 items or fewer',
      });
      return z.NEVER;
    }

    const tooLong = items.find((item) => item.length > 80);

    if (tooLong) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Each technology must be 80 characters or fewer',
      });
      return z.NEVER;
    }

    return items;
  });

const experienceFieldsSchema = z.object({
  company: requiredText('Company', 160),
  role: requiredText('Role', 160),
  location: optionalText(160),
  employmentType: z.enum(EXPERIENCE_EMPLOYMENT_TYPES, {
    errorMap: () => ({ message: 'Select a valid employment type' }),
  }),
  companyLogo: optionalResourceUrlSchema,
  technologies: technologiesSchema,
  startDate: isoDateStringSchema,
  endDate: optionalIsoDateSchema,
  current: z.boolean(),
  summary: requiredText('Summary', 5000),
  achievements: textListSchema('Achievements', { split: 'lines', maxItems: 20, maxLength: 400 }),
  displayOrder: z.coerce
    .number({ invalid_type_error: 'Display order must be a number' })
    .int('Display order must be a whole number')
    .min(0, 'Display order must be 0 or greater')
    .max(10_000, 'Display order must be 10000 or fewer'),
});

function refineCurrentPosition(
  data: {
    readonly current: boolean;
    readonly startDate: string;
    readonly endDate: string | null;
  },
  ctx: z.RefinementCtx,
): void {
  if (data.current && data.endDate !== null) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'End date must be empty for a current position',
      path: ['endDate'],
    });
  }

  if (!data.current && data.endDate === null) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'End date is required when this is not a current position',
      path: ['endDate'],
    });
  }

  if (data.endDate !== null && data.startDate > data.endDate) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Start date must be on or before the end date',
      path: ['startDate'],
    });
  }
}

export const getExperiencesSchema = z.object({});

export const getExperienceSchema = z.object({
  id: z.string().uuid('Invalid experience ID'),
});

export const deleteExperienceSchema = z.object({
  id: z.string().uuid('Invalid experience ID'),
});

export const createExperienceSchema = experienceFieldsSchema.superRefine(
  refineCurrentPosition,
);

export const updateExperienceSchema = experienceFieldsSchema
  .extend({
    id: z.string().uuid('Invalid experience ID'),
  })
  .superRefine(refineCurrentPosition);

export type GetExperiencesInput = z.infer<typeof getExperiencesSchema>;
export type GetExperienceInput = z.infer<typeof getExperienceSchema>;
export type DeleteExperienceInput = z.infer<typeof deleteExperienceSchema>;
export type CreateExperienceFormInput = z.infer<typeof createExperienceSchema>;
export type UpdateExperienceFormInput = z.infer<typeof updateExperienceSchema>;
