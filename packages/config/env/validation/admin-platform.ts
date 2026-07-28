import { resolveAtlasEnvironment } from '../resolve-environment';
import type { AdminPlatformEnv } from '../types';
import { parseAuthEnv } from './auth';
import { parseDatabaseEnv } from './database';
import type { EnvValidationOptions } from './shared';

export interface ValidateAdminPlatformOptions extends EnvValidationOptions {
  readonly requireAuth?: boolean;
}

export function parseAdminPlatformEnv(
  options: ValidateAdminPlatformOptions = {},
): AdminPlatformEnv {
  const database = parseDatabaseEnv(options);
  const atlasEnv = resolveAtlasEnvironment(options.env ?? process.env);
  const requireAuth = options.requireAuth ?? atlasEnv !== 'test';
  const auth = requireAuth ? parseAuthEnv(options) : tryParseAuthOptional(options);

  return {
    atlasEnv,
    databaseUrl: database.url,
    authSecret: auth?.secret,
    betterAuthUrl: auth?.baseUrl ?? 'http://localhost:3002',
  };
}

function tryParseAuthOptional(
  options: EnvValidationOptions,
): { secret: string; baseUrl: string } | null {
  try {
    return parseAuthEnv(options);
  } catch {
    return null;
  }
}

export function validateAdminPlatformEnv(
  options: ValidateAdminPlatformOptions = {},
): AdminPlatformEnv {
  return parseAdminPlatformEnv(options);
}
