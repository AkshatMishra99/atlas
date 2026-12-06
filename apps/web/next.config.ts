import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { NextConfig } from 'next';

const require = createRequire(import.meta.url);

const workspaceRoot = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..',
);

// The portfolio reads the CMS database, so it loads the same root .env files as the admin.
const { loadEnvFiles } = require('../../packages/config/env/scripts/load-env.mjs') as {
  loadEnvFiles: (options?: { rootDirectory?: string }) => void;
};

loadEnvFiles({ rootDirectory: workspaceRoot });

const nextConfig: NextConfig = {
  outputFileTracingRoot: workspaceRoot,
  transpilePackages: ['@atlas/ui', '@atlas/database', '@atlas/config', '@atlas/content'],
};

export default nextConfig;
