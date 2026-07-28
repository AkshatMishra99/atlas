import { z } from 'zod';

import type { AtlasEnvironment } from '../types';

export const postgresUrlSchema = z
  .string()
  .min(1, 'DATABASE_URL is required')
  .refine(
    (value) =>
      value.startsWith('postgresql://') || value.startsWith('postgres://'),
    'DATABASE_URL must be a PostgreSQL connection string',
  );

export const urlSchema = z.string().url();

export function createAuthSecretSchema(atlasEnv: AtlasEnvironment) {
  if (atlasEnv === 'production' || atlasEnv === 'staging') {
    return z
      .string()
      .min(
        32,
        'AUTH_SECRET must be at least 32 characters in staging and production',
      );
  }

  return z.string().min(1, 'AUTH_SECRET is required');
}

export interface EnvValidationOptions {
  readonly env?: NodeJS.ProcessEnv;
}

export function formatValidationError(
  atlasEnv: AtlasEnvironment,
  issues: z.ZodIssue[],
): Error {
  const formatted = issues
    .map((issue) => `- ${issue.path.join('.')}: ${issue.message}`)
    .join('\n');

  return new Error(
    [
      'Invalid environment configuration.',
      `Resolved environment: ${atlasEnv}`,
      '',
      formatted,
      '',
      'See docs/environment.md.',
    ].join('\n'),
  );
}

export function resolveAuthSecret(
  raw: NodeJS.ProcessEnv | Readonly<Record<string, string | undefined>>,
): string | undefined {
  return raw.AUTH_SECRET ?? raw.BETTER_AUTH_SECRET;
}

export function resolveBetterAuthUrl(
  raw: NodeJS.ProcessEnv | Readonly<Record<string, string | undefined>>,
  atlasEnv: AtlasEnvironment,
): string {
  const configuredUrl = raw.BETTER_AUTH_URL ?? raw.ADMIN_URL;

  if (configuredUrl) {
    return configuredUrl;
  }

  if (atlasEnv === 'development' || atlasEnv === 'test') {
    return 'http://localhost:3002';
  }

  throw new Error(
    'BETTER_AUTH_URL or ADMIN_URL must be set in staging and production.',
  );
}
