import { z } from 'zod';

import { resolveAtlasEnvironment } from '../resolve-environment';
import type { AdminSeedEnv } from '../types';
import { formatValidationError, type EnvValidationOptions } from './shared';

const adminSeedEnvSchema = z.object({
  ADMIN_EMAIL: z.string().email(),
  ADMIN_PASSWORD: z.string().min(8),
  ADMIN_NAME: z.string().min(1).optional(),
});

export function parseAdminSeedEnv(
  options: EnvValidationOptions = {},
): AdminSeedEnv {
  const env = options.env ?? process.env;
  const atlasEnv = resolveAtlasEnvironment(env);
  const parsed = adminSeedEnvSchema.safeParse(env);

  if (!parsed.success) {
    throw formatValidationError(atlasEnv, parsed.error.issues);
  }

  return {
    email: parsed.data.ADMIN_EMAIL,
    password: parsed.data.ADMIN_PASSWORD,
    name: parsed.data.ADMIN_NAME ?? 'Administrator',
  };
}

export function tryParseAdminSeedEnv(
  options: EnvValidationOptions = {},
): AdminSeedEnv | null {
  try {
    return parseAdminSeedEnv(options);
  } catch {
    return null;
  }
}

export function getAdminSeedEnv(
  options: EnvValidationOptions = {},
): AdminSeedEnv {
  return parseAdminSeedEnv(options);
}
