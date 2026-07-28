import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { parse } from 'dotenv';

import { resolveAtlasEnvironment } from './resolve-environment';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const configPackageRoot = resolve(scriptDirectory, '..');
const repositoryRoot = resolve(configPackageRoot, '../..');

const ENV_FILE_NAMES = {
  shared: ['.env', '.env.local'],
  environment: (atlasEnvironment: string) => [
    `.env.${atlasEnvironment}`,
    `.env.${atlasEnvironment}.local`,
  ],
} as const;

let atlasEnvLoaded = false;

function applyParsedEnvFile(
  filePath: string,
  initialEnvKeys: ReadonlySet<string>,
): void {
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

export function getRepositoryRoot(): string {
  return repositoryRoot;
}

export function loadEnvFiles(options: { rootDirectory?: string } = {}) {
  const rootDirectory = options.rootDirectory ?? repositoryRoot;
  const initialEnvKeys = new Set(Object.keys(process.env));

  for (const fileName of ENV_FILE_NAMES.shared) {
    applyParsedEnvFile(resolve(rootDirectory, fileName), initialEnvKeys);
  }

  const atlasEnvironment = resolveAtlasEnvironment(process.env);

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

export function ensureAtlasEnvLoaded(): void {
  if (atlasEnvLoaded) {
    return;
  }

  loadEnvFiles();
  atlasEnvLoaded = true;
}

export function resetAtlasEnvLoaded(): void {
  atlasEnvLoaded = false;
}

export function requireDatabaseUrl(): void {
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
