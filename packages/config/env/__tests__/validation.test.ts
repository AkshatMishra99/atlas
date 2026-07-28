import { describe, expect, it } from 'vitest';

import { parseAdminPlatformEnv } from '../validation/admin-platform';
import { parseAdminSeedEnv } from '../validation/admin-seed';
import { parseAuthEnv } from '../validation/auth';
import { parseDatabaseEnv } from '../validation/database';

const validDatabaseUrl =
  'postgresql://atlas:atlas@localhost:5432/atlas?schema=public';

describe('parseDatabaseEnv', () => {
  it('accepts a valid PostgreSQL connection string', () => {
    expect(
      parseDatabaseEnv({
        env: { DATABASE_URL: validDatabaseUrl },
      }).url,
    ).toBe(validDatabaseUrl);
  });

  it('rejects a missing DATABASE_URL', () => {
    expect(() =>
      parseDatabaseEnv({
        env: {},
      }),
    ).toThrow(/DATABASE_URL/);
  });

  it('rejects an invalid DATABASE_URL scheme', () => {
    expect(() =>
      parseDatabaseEnv({
        env: { DATABASE_URL: 'mysql://localhost/atlas' },
      }),
    ).toThrow(/PostgreSQL connection string/);
  });
});

describe('parseAuthEnv', () => {
  it('accepts development auth configuration', () => {
    expect(
      parseAuthEnv({
        env: {
          ATLAS_ENV: 'development',
          AUTH_SECRET: 'development-secret',
        },
      }),
    ).toEqual({
      secret: 'development-secret',
      baseUrl: 'http://localhost:3002',
    });
  });

  it('requires AUTH_SECRET for authentication', () => {
    expect(() =>
      parseAuthEnv({
        env: {
          ATLAS_ENV: 'development',
        },
      }),
    ).toThrow(/AUTH_SECRET/);
  });

  it('requires a 32-character secret in staging', () => {
    expect(() =>
      parseAuthEnv({
        env: {
          ATLAS_ENV: 'staging',
          AUTH_SECRET: 'too-short',
          BETTER_AUTH_URL: 'https://admin-staging.example.com',
        },
      }),
    ).toThrow(/32 characters/);
  });

  it('rejects an invalid BETTER_AUTH_URL', () => {
    expect(() =>
      parseAuthEnv({
        env: {
          ATLAS_ENV: 'development',
          AUTH_SECRET: 'development-secret',
          BETTER_AUTH_URL: 'not-a-url',
        },
      }),
    ).toThrow(/Invalid url/);
  });

  it('accepts BETTER_AUTH_SECRET as an alias', () => {
    expect(
      parseAuthEnv({
        env: {
          ATLAS_ENV: 'development',
          BETTER_AUTH_SECRET: 'alias-secret',
        },
      }).secret,
    ).toBe('alias-secret');
  });
});

describe('parseAdminSeedEnv', () => {
  it('requires seed-only variables together', () => {
    expect(
      parseAdminSeedEnv({
        env: {
          ADMIN_EMAIL: 'admin@example.com',
          ADMIN_PASSWORD: 'secure-password',
        },
      }),
    ).toEqual({
      email: 'admin@example.com',
      password: 'secure-password',
      name: 'Administrator',
    });
  });

  it('rejects invalid seed email addresses', () => {
    expect(() =>
      parseAdminSeedEnv({
        env: {
          ADMIN_EMAIL: 'not-an-email',
          ADMIN_PASSWORD: 'secure-password',
        },
      }),
    ).toThrow(/Invalid email/);
  });

  it('rejects short seed passwords', () => {
    expect(() =>
      parseAdminSeedEnv({
        env: {
          ADMIN_EMAIL: 'admin@example.com',
          ADMIN_PASSWORD: 'short',
        },
      }),
    ).toThrow(/at least 8/);
  });
});

describe('parseAdminPlatformEnv', () => {
  it('requires database configuration for admin runtime', () => {
    expect(() =>
      parseAdminPlatformEnv({
        env: {
          ATLAS_ENV: 'development',
          AUTH_SECRET: 'development-secret',
        },
        requireAuth: true,
      }),
    ).toThrow(/DATABASE_URL/);
  });

  it('does not require auth when explicitly disabled for tests', () => {
    expect(
      parseAdminPlatformEnv({
        env: {
          ATLAS_ENV: 'test',
          DATABASE_URL: validDatabaseUrl,
        },
        requireAuth: false,
      }),
    ).toMatchObject({
      atlasEnv: 'test',
      databaseUrl: validDatabaseUrl,
      authSecret: undefined,
      betterAuthUrl: 'http://localhost:3002',
    });
  });

  it('combines database and auth validation for admin runtime', () => {
    expect(
      parseAdminPlatformEnv({
        env: {
          ATLAS_ENV: 'development',
          DATABASE_URL: validDatabaseUrl,
          AUTH_SECRET: 'development-secret',
          BETTER_AUTH_URL: 'http://localhost:3002',
        },
        requireAuth: true,
      }),
    ).toEqual({
      atlasEnv: 'development',
      databaseUrl: validDatabaseUrl,
      authSecret: 'development-secret',
      betterAuthUrl: 'http://localhost:3002',
    });
  });
});
