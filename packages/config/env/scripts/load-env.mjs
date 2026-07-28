import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { parse } from 'dotenv';

const ATLAS_ENVIRONMENTS = new Set([
  'development',
  'staging',
  'production',
  'test',
]);

// Keep resolution behavior aligned with ../resolve-environment.ts.
function resolveAtlasEnvironmentFromProcessEnv() {
  const explicitEnvironment = process.env.ATLAS_ENV?.trim();

  if (explicitEnvironment && ATLAS_ENVIRONMENTS.has(explicitEnvironment)) {
    return explicitEnvironment;
  }

  switch (process.env.VERCEL_ENV?.trim()) {
    case 'production':
      return 'production';
    case 'preview':
      return 'staging';
    case 'development':
      return 'development';
    default:
      break;
  }

  switch (process.env.NODE_ENV?.trim()) {
    case 'production':
      return 'production';
    case 'test':
      return 'test';
    case 'development':
      return 'development';
    default:
      return 'development';
  }
}

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const configPackageRoot = resolve(scriptDirectory, '../..');
const repositoryRoot = resolve(configPackageRoot, '../..');

const ENV_FILE_NAMES = {
  shared: ['.env', '.env.local'],
  environment: (atlasEnvironment) => [
    `.env.${atlasEnvironment}`,
    `.env.${atlasEnvironment}.local`,
  ],
};

let atlasEnvLoaded = false;

function applyParsedEnvFile(filePath, initialEnvKeys) {
  if (!existsSync(filePath)) {
    return;
  }

  const parsed = parse(readFileSync(filePath));

  for (const [key, value] of Object.entries(parsed)) {
    if (value === undefined || initialEnvKeys.has(key)) {
      continue;
    }

    process.env[key] = value;
  }
}

export function getRepositoryRoot() {
  return repositoryRoot;
}

export function loadEnvFiles(options = {}) {
  const rootDirectory = options.rootDirectory ?? repositoryRoot;
  const initialEnvKeys = new Set(Object.keys(process.env));

  for (const fileName of ENV_FILE_NAMES.shared) {
    applyParsedEnvFile(resolve(rootDirectory, fileName), initialEnvKeys);
  }

  const atlasEnvironment = resolveAtlasEnvironmentFromProcessEnv();

  for (const fileName of ENV_FILE_NAMES.environment(atlasEnvironment)) {
    applyParsedEnvFile(resolve(rootDirectory, fileName), initialEnvKeys);
  }

  if (!process.env.ATLAS_ENV) {
    process.env.ATLAS_ENV = atlasEnvironment;
  }

  return {
    atlasEnvironment,
    loadedFrom: rootDirectory,
  };
}

export function ensureAtlasEnvLoaded() {
  if (atlasEnvLoaded) {
    return;
  }

  loadEnvFiles();
  atlasEnvLoaded = true;
}

export function resetAtlasEnvLoaded() {
  atlasEnvLoaded = false;
}

export function requireDatabaseUrl() {
  loadEnvFiles();

  if (!process.env.DATABASE_URL) {
    console.error(
      [
        'DATABASE_URL is not set.',
        '',
        'Configure one of the following:',
        `  ${resolve(repositoryRoot, '.env')}`,
        `  ${resolve(repositoryRoot, '.env.local')}`,
        `  ${resolve(repositoryRoot, '.env.development')}`,
        '',
        'Copy .env.development.example to .env and fill in the values.',
        'See docs/environment.md.',
      ].join('\n'),
    );
    process.exit(1);
  }
}
