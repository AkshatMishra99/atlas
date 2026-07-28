export {
  ensureAtlasEnvLoaded,
  getRepositoryRoot,
  loadEnvFiles,
  requireDatabaseUrl,
  resetAtlasEnvLoaded,
} from './load-env-files';

export type {
  AdminPlatformEnv,
  AdminSeedEnv,
  AtlasEnvironment,
  AuthEnv,
  DatabaseEnv,
} from './types';

export {
  resolveAtlasEnvironment,
  resolveNodeEnvironment,
} from './resolve-environment';

export {
  getAdminSeedEnv,
  getAuthEnv,
  getDatabaseEnv,
  isAuthConfigured,
  isDatabaseConfigured,
  parseAdminPlatformEnv,
  parseAdminSeedEnv,
  parseAuthEnv,
  parseDatabaseEnv,
  tryParseAdminSeedEnv,
  tryParseAuthEnv,
  tryParseDatabaseEnv,
  validateAdminPlatformEnv,
  type EnvValidationOptions,
  type ValidateAdminPlatformOptions,
} from './validation';

export type { ClientEnv, ClientEnvValidationOptions } from './client';
export {
  getPublicEnvSnapshot,
  parseClientEnv,
  tryParseClientEnv,
} from './client';
