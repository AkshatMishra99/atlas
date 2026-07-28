import {
  getAdminSeedEnv,
  getAuthEnv,
  getDatabaseEnv,
  isDatabaseConfigured,
} from '@atlas/config/env';

export interface DatabaseConfig {
  readonly url: string;
}

export interface AuthConfig {
  readonly secret: string;
  readonly baseUrl: string;
}

export function getDatabaseConfig(): DatabaseConfig {
  const env = getDatabaseEnv();

  return {
    url: env.url,
  };
}

export function getAuthConfig(): AuthConfig {
  const env = getAuthEnv();

  return {
    secret: env.secret,
    baseUrl: env.baseUrl,
  };
}

export { isDatabaseConfigured, getAdminSeedEnv };

export type { AdminSeedEnv } from '@atlas/config/env';
