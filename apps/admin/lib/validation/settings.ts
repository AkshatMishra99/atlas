import { z } from 'zod';

export const getSiteSettingsSchema = z.object({});

export const saveSiteSettingsSchema = z.object({
  siteTitle: z.string().trim().max(70, 'Keep the title to 70 characters or fewer so search results show it whole'),
  seoDescription: z
    .string()
    .trim()
    .max(160, 'Keep the description to 160 characters or fewer so search results show it whole'),
  openToWork: z.boolean(),
  availabilityNote: z
    .string()
    .trim()
    .min(1, 'Availability note is required')
    .max(280, 'Availability note must be 280 characters or fewer'),
});

export type SaveSiteSettingsInput = z.infer<typeof saveSiteSettingsSchema>;
