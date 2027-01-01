import { spawnSync } from 'node:child_process';

import { loadEnvFiles } from '../../config/env/scripts/load-env.mjs';

loadEnvFiles();

if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL =
    'postgresql://placeholder:placeholder@localhost:5432/atlas?schema=public';
}

const result = spawnSync('prisma', ['generate'], {
  stdio: 'inherit',
  shell: true,
  env: process.env,
});

const status = result.status ?? 1;

// On install, a failed generate (e.g. a running dev server holding the engine
// file on Windows) shouldn't fail the whole install; the existing client stays.
if (status !== 0 && process.argv.includes('--warn-on-failure')) {
  console.warn('[database] prisma generate failed during install; run `pnpm --filter @atlas/database db:generate` once dev servers are stopped.');
  process.exit(0);
}

process.exit(status);
