'use server';

import { z } from 'zod';

import { createAction } from './action-result';

const demoNotificationSchema = z.object({
  message: z.string().min(1, 'Message is required').max(200),
  variant: z.enum(['success', 'error', 'warning', 'info']).default('success'),
});

export type DemoNotificationInput = z.infer<typeof demoNotificationSchema>;

export interface DemoNotificationOutput {
  readonly message: string;
  readonly variant: DemoNotificationInput['variant'];
}

export const sendDemoNotification = createAction(
  demoNotificationSchema,
  async (input): Promise<DemoNotificationOutput> => ({
    message: input.message,
    variant: input.variant ?? 'success',
  }),
);

const demoDeleteSchema = z.object({
  id: z.string().min(1, 'ID is required'),
  label: z.string().min(1, 'Label is required'),
});

export type DemoDeleteInput = z.infer<typeof demoDeleteSchema>;

export interface DemoDeleteOutput {
  readonly id: string;
  readonly deleted: true;
}

export const deleteDemoItem = createAction(
  demoDeleteSchema,
  async (input): Promise<DemoDeleteOutput> => ({
    id: input.id,
    deleted: true,
  }),
);

const demoFormSchema = z.object({
  title: z.string().min(1, 'Title is required').max(120),
  slug: z
    .string()
    .min(1, 'Slug is required')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Invalid slug format'),
  description: z.string().max(500).optional(),
  published: z.coerce.boolean().default(false),
});

export type DemoFormInput = z.infer<typeof demoFormSchema>;

export interface DemoFormOutput {
  readonly title: string;
  readonly slug: string;
  readonly description?: string;
  readonly published: boolean;
}

export const submitDemoForm = createAction(
  demoFormSchema,
  async (input): Promise<DemoFormOutput> => ({
    title: input.title,
    slug: input.slug,
    published: input.published ?? false,
    ...(input.description ? { description: input.description } : {}),
  }),
);
