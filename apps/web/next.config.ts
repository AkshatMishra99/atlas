import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PrismaPlugin } from '@prisma/nextjs-monorepo-workaround-plugin';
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

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
];

const nextConfig: NextConfig = {
  outputFileTracingRoot: workspaceRoot,
  poweredByHeader: false,
  // pnpm keeps the Prisma query engine outside the app folder; this copies it
  // into the server bundle so deployed functions can find it.
  webpack(config, { isServer }) {
    if (isServer) {
      config.plugins = [...(config.plugins ?? []), new PrismaPlugin()];
    }
    return config;
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  transpilePackages: ['@atlas/ui', '@atlas/database', '@atlas/config', '@atlas/content'],
};

export default nextConfig;
