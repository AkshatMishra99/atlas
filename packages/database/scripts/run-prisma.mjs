import { spawnSync } from 'node:child_process';

import { requireDatabaseUrl } from './load-env.mjs';

requireDatabaseUrl();

const prismaArgs = process.argv.slice(2);

if (prismaArgs.length === 0) {
  console.error('Usage: node scripts/run-prisma.mjs <prisma-command> [args...]');
  process.exit(1);
}

const result = spawnSync('prisma', prismaArgs, {
  stdio: 'inherit',
  shell: true,
  env: process.env,
});

process.exit(result.status ?? 1);
