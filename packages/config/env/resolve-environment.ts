import type { AtlasEnvironment } from './types';

const ATLAS_ENVIRONMENTS = [
  'development',
  'staging',
  'production',
  'test',
] as const satisfies readonly AtlasEnvironment[];

function isAtlasEnvironment(value: string): value is AtlasEnvironment {
  return ATLAS_ENVIRONMENTS.includes(value as AtlasEnvironment);
}

function mapVercelEnvironment(
  vercelEnv: string | undefined,
): AtlasEnvironment | undefined {
  switch (vercelEnv) {
    case 'production':
      return 'production';
    case 'preview':
      return 'staging';
    case 'development':
      return 'development';
    default:
      return undefined;
  }
}

function mapNodeEnvironment(
  nodeEnv: string | undefined,
): AtlasEnvironment | undefined {
  switch (nodeEnv) {
    case 'production':
      return 'production';
    case 'test':
      return 'test';
    case 'development':
      return 'development';
    default:
      return undefined;
  }
}

export function resolveAtlasEnvironment(
  env: NodeJS.ProcessEnv = process.env,
): AtlasEnvironment {
  const explicitEnvironment = env.ATLAS_ENV?.trim();

  if (explicitEnvironment && isAtlasEnvironment(explicitEnvironment)) {
    return explicitEnvironment;
  }

  const vercelEnvironment = mapVercelEnvironment(env.VERCEL_ENV?.trim());

  if (vercelEnvironment) {
    return vercelEnvironment;
  }

  const nodeEnvironment = mapNodeEnvironment(env.NODE_ENV?.trim());

  if (nodeEnvironment) {
    return nodeEnvironment;
  }

  return 'development';
}

export function resolveNodeEnvironment(
  env: NodeJS.ProcessEnv = process.env,
): 'development' | 'production' | 'test' {
  const nodeEnv = env.NODE_ENV?.trim();

  if (nodeEnv === 'production' || nodeEnv === 'test' || nodeEnv === 'development') {
    return nodeEnv;
  }

  return resolveAtlasEnvironment(env) === 'production'
    ? 'production'
    : 'development';
}
