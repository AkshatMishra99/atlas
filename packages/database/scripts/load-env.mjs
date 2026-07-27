import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const packageRoot = resolve(scriptDirectory, '..');
const repositoryRoot = resolve(packageRoot, '../..');

function parseEnvLine(line) {
  const trimmed = line.trim();

  if (!trimmed || trimmed.startsWith('#')) {
    return null;
  }

  const separatorIndex = trimmed.indexOf('=');

  if (separatorIndex === -1) {
    return null;
  }

  const key = trimmed.slice(0, separatorIndex).trim();
  let value = trimmed.slice(separatorIndex + 1).trim();

  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1);
  }

  return { key, value };
}

function loadEnvFile(filePath) {
  if (!existsSync(filePath)) {
    return;
  }

  const content = readFileSync(filePath, 'utf8');

  for (const line of content.split('\n')) {
    const parsed = parseEnvLine(line);

    if (!parsed || parsed.key in process.env) {
      continue;
    }

    process.env[parsed.key] = parsed.value;
  }
}

export function loadDatabaseEnv() {
  loadEnvFile(resolve(repositoryRoot, '.env'));
  loadEnvFile(resolve(repositoryRoot, '.env.local'));
  loadEnvFile(resolve(packageRoot, '.env'));
}

export function requireDatabaseUrl() {
  loadDatabaseEnv();

  if (!process.env.DATABASE_URL) {
    console.error(
      [
        'DATABASE_URL is not set.',
        '',
        'Add it to one of these files:',
        `  ${resolve(repositoryRoot, '.env')}`,
        `  ${resolve(repositoryRoot, '.env.local')}`,
        `  ${resolve(packageRoot, '.env')}`,
        '',
        'The variable name must be exactly DATABASE_URL.',
      ].join('\n'),
    );
    process.exit(1);
  }
}
