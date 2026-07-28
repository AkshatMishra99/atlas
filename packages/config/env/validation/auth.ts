import { z } from 'zod';

import { resolveAtlasEnvironment } from '../resolve-environment';
import type { AuthEnv } from '../types';
import {
  createAuthSecretSchema,
  formatValidationError,
  resolveAuthSecret,
  resolveBetterAuthUrl,
  urlSchema,
  type EnvValidationOptions,
} from './shared';

function createAuthEnvSchema(atlasEnv: ReturnType<typeof resolveAtlasEnvironment>) {
  return z.object({
    AUTH_SECRET: createAuthSecretSchema(atlasEnv).optional(),
    BETTER_AUTH_SECRET: z.string().min(1).optional(),
    BETTER_AUTH_URL: urlSchema.optional(),
    ADMIN_URL: urlSchema.optional(),
  });
}

export function parseAuthEnv(options: EnvValidationOptions = {}): AuthEnv {
  const env = options.env ?? process.env;
  const atlasEnv = resolveAtlasEnvironment(env);
  const schema = createAuthEnvSchema(atlasEnv);
  const parsed = schema.safeParse(env);

  if (!parsed.success) {
    throw formatValidationError(atlasEnv, parsed.error.issues);
  }

  const secret = resolveAuthSecret(parsed.data);

  if (!secret) {
    throw new Error(
      'AUTH_SECRET (or BETTER_AUTH_SECRET) must be set for authentication.',
    );
  }

  return {
    secret,
    baseUrl: resolveBetterAuthUrl(parsed.data, atlasEnv),
  };
}

export function tryParseAuthEnv(
  options: EnvValidationOptions = {},
): AuthEnv | null {
  try {
    return parseAuthEnv(options);
  } catch {
    return null;
  }
}

export function getAuthEnv(options: EnvValidationOptions = {}): AuthEnv {
  return parseAuthEnv(options);
}

export function isAuthConfigured(
  env: NodeJS.ProcessEnv = process.env,
): boolean {
  return Boolean(resolveAuthSecret(env));
}
