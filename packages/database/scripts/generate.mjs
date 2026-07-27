import { spawnSync } from 'node:child_process';

import { loadDatabaseEnv } from './load-env.mjs';

loadDatabaseEnv();

if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL =
    'postgresql://placeholder:placeholder@localhost:5432/atlas?schema=public';
}

const result = spawnSync('prisma', ['generate'], {
  stdio: 'inherit',
  shell: true,
  env: process.env,
});

process.exit(result.status ?? 1);
