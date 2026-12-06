import { z } from 'zod';

const profileUrl = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} URL is required`)
    .max(2048, 'URL must be 2048 characters or fewer')
    .url(`Enter a full ${label} URL, starting with https://`);

export const getContactSchema = z.object({});

export const saveContactSchema = z.object({
  id: z.string().uuid('Invalid contact ID').nullable(),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .max(320, 'Email must be 320 characters or fewer')
    .email('Enter a valid email address'),
  github: profileUrl('GitHub'),
  linkedin: profileUrl('LinkedIn'),
  website: z
    .string()
    .trim()
    .max(2048, 'URL must be 2048 characters or fewer')
    .refine((value) => value.length === 0 || /^https?:\/\//i.test(value), 'Enter a full URL, starting with https://')
    .nullable()
    .optional()
    .transform((value): string | null => (value ? value : null)),
});

export type GetContactInput = z.infer<typeof getContactSchema>;
export type SaveContactFormInput = z.input<typeof saveContactSchema>;
