import { z } from 'zod';

import { resolveAtlasEnvironment } from '../resolve-environment';
import type { DatabaseEnv } from '../types';
import {
  formatValidationError,
  postgresUrlSchema,
  type EnvValidationOptions,
} from './shared';

const databaseEnvSchema = z.object({
  DATABASE_URL: postgresUrlSchema,
});

export function parseDatabaseEnv(
  options: EnvValidationOptions = {},
): DatabaseEnv {
  const env = options.env ?? process.env;
  const atlasEnv = resolveAtlasEnvironment(env);
  const parsed = databaseEnvSchema.safeParse(env);

  if (!parsed.success) {
    throw formatValidationError(atlasEnv, parsed.error.issues);
  }

  return {
    url: parsed.data.DATABASE_URL,
  };
}

export function tryParseDatabaseEnv(
  options: EnvValidationOptions = {},
): DatabaseEnv | null {
  try {
    return parseDatabaseEnv(options);
  } catch {
    return null;
  }
}

export function getDatabaseEnv(
  options: EnvValidationOptions = {},
): DatabaseEnv {
  return parseDatabaseEnv(options);
}

export function isDatabaseConfigured(
  env: NodeJS.ProcessEnv = process.env,
): boolean {
  const databaseUrl = env.DATABASE_URL?.trim();

  return Boolean(databaseUrl);
}
