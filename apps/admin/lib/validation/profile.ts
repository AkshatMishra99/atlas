import { z } from 'zod';

import { textListSchema } from './shared-schemas';

const requiredText = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .max(max, `${label} must be ${max} characters or fewer`);

/**
 * Accepts absolute http(s) URLs or site-relative paths (e.g. `/resume.pdf`).
 */
export const resourceUrlSchema = z
  .string()
  .trim()
  .min(1, 'URL is required')
  .max(2048, 'URL must be 2048 characters or fewer')
  .refine(
    (value) => value.startsWith('/') || /^https?:\/\//i.test(value),
    'Enter a valid URL or site path',
  );

export const optionalResourceUrlSchema = z
  .string()
  .trim()
  .max(2048, 'URL must be 2048 characters or fewer')
  .refine(
    (value) =>
      value.length === 0 ||
      value.startsWith('/') ||
      /^https?:\/\//i.test(value),
    'Enter a valid URL or site path',
  )
  .nullable()
  .optional()
  .transform((value): string | null => {
    if (value === undefined || value === null || value.length === 0) {
      return null;
    }

    return value;
  });

export const getProfileSchema = z.object({});

export const updateProfileSchema = z.object({
  id: z.string().uuid('Invalid profile ID'),
  name: requiredText('Name', 120),
  title: requiredText('Title', 160),
  valueProposition: requiredText('Value proposition', 500),
  summary: requiredText('Summary', 5000),
  location: requiredText('Location', 160),
  resumeUrl: resourceUrlSchema,
  profileImage: optionalResourceUrlSchema,
  introduction: z
    .string()
    .trim()
    .max(1000, 'Introduction must be 1000 characters or fewer')
    .optional()
    .transform((value) => value ?? ''),
  coreExpertise: textListSchema('Core expertise', { split: 'commas', maxItems: 20, maxLength: 80 }),
  careerHighlights: textListSchema('Career highlights', { split: 'lines', maxItems: 12, maxLength: 300 }),
  technologies: textListSchema('Technologies', { split: 'commas', maxItems: 60, maxLength: 80 }),
});

export type GetProfileInput = z.infer<typeof getProfileSchema>;

export interface UpdateProfileFormInput {
  readonly id: string;
  readonly name: string;
  readonly title: string;
  readonly valueProposition: string;
  readonly summary: string;
  readonly location: string;
  readonly resumeUrl: string;
  readonly profileImage: string | null;
  readonly introduction?: string;
  readonly coreExpertise?: readonly string[] | string;
  readonly careerHighlights?: readonly string[] | string;
  readonly technologies?: readonly string[] | string;
}
