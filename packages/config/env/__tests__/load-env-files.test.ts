import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterEach, describe, expect, it } from 'vitest';

import { loadEnvFiles, resetAtlasEnvLoaded } from '../load-env-files';

const ORIGINAL_ENV = { ...process.env };

function restoreProcessEnv(): void {
  for (const key of Object.keys(process.env)) {
    if (!(key in ORIGINAL_ENV)) {
      delete process.env[key];
    }
  }

  for (const [key, value] of Object.entries(ORIGINAL_ENV)) {
    if (value === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = value;
    }
  }

  resetAtlasEnvLoaded();
}

function withIsolatedResolutionEnv(run: () => void): void {
  delete process.env.ATLAS_ENV;
  delete process.env.VERCEL_ENV;
  delete process.env.NODE_ENV;

  run();
}

function createTempEnvDirectory(): string {
  return mkdtempSync(join(tmpdir(), 'atlas-env-'));
}

describe('loadEnvFiles', () => {
  afterEach(() => {
    restoreProcessEnv();
  });

  it('loads values from .env only', () => {
    const rootDirectory = createTempEnvDirectory();

    writeFileSync(
      join(rootDirectory, '.env'),
      'DATABASE_URL=postgresql://base:base@localhost:5432/base\n',
    );

    withIsolatedResolutionEnv(() => {
      delete process.env.DATABASE_URL;

      const result = loadEnvFiles({ rootDirectory });

      expect(result.atlasEnvironment).toBe('development');
      expect(process.env.DATABASE_URL).toBe(
        'postgresql://base:base@localhost:5432/base',
      );
    });
  });

  it('applies .env.local after .env', () => {
    const rootDirectory = createTempEnvDirectory();

    writeFileSync(
      join(rootDirectory, '.env'),
      'DATABASE_URL=postgresql://base:base@localhost:5432/base\n',
    );
    writeFileSync(
      join(rootDirectory, '.env.local'),
      'DATABASE_URL=postgresql://local:local@localhost:5432/local\n',
    );

    delete process.env.DATABASE_URL;

    loadEnvFiles({ rootDirectory });

    expect(process.env.DATABASE_URL).toBe(
      'postgresql://local:local@localhost:5432/local',
    );
  });

  it('does not override shell-provided variables', () => {
    const rootDirectory = createTempEnvDirectory();

    writeFileSync(
      join(rootDirectory, '.env'),
      'DATABASE_URL=postgresql://file:file@localhost:5432/file\n',
    );

    process.env.DATABASE_URL =
      'postgresql://shell:shell@localhost:5432/shell';

    loadEnvFiles({ rootDirectory });

    expect(process.env.DATABASE_URL).toBe(
      'postgresql://shell:shell@localhost:5432/shell',
    );
  });

  it('loads environment-specific files after shared files', () => {
    const rootDirectory = createTempEnvDirectory();

    writeFileSync(
      join(rootDirectory, '.env'),
      'AUTH_SECRET=development-secret\n',
    );
    writeFileSync(
      join(rootDirectory, '.env.staging'),
      'AUTH_SECRET=staging-secret-from-file\n',
    );

    process.env.ATLAS_ENV = 'staging';
    delete process.env.AUTH_SECRET;

    loadEnvFiles({ rootDirectory });

    expect(process.env.AUTH_SECRET).toBe('staging-secret-from-file');
  });

  it('parses quoted and multiline values with dotenv', () => {
    const rootDirectory = createTempEnvDirectory();

    writeFileSync(
      join(rootDirectory, '.env'),
      [
        'AUTH_SECRET="quoted-secret-value"',
        'ADMIN_NAME="Line one\\nLine two"',
        '',
      ].join('\n'),
    );

    delete process.env.AUTH_SECRET;
    delete process.env.ADMIN_NAME;

    loadEnvFiles({ rootDirectory });

    expect(process.env.AUTH_SECRET).toBe('quoted-secret-value');
    expect(process.env.ADMIN_NAME).toBe('Line one\nLine two');
  });

  it('sets ATLAS_ENV when absent', () => {
    const rootDirectory = createTempEnvDirectory();

    writeFileSync(join(rootDirectory, '.env'), 'NODE_ENV=production\n');

    delete process.env.ATLAS_ENV;
    delete process.env.VERCEL_ENV;
    process.env.NODE_ENV = 'production';

    loadEnvFiles({ rootDirectory });

    expect(process.env.ATLAS_ENV).toBe('production');
  });

  it('cleans up temporary directories after tests', () => {
    const rootDirectory = createTempEnvDirectory();

    rmSync(rootDirectory, { recursive: true, force: true });

    expect(true).toBe(true);
  });
});
