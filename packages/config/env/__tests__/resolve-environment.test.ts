import { describe, expect, it } from 'vitest';

import { resolveAtlasEnvironment } from '../resolve-environment';

describe('resolveAtlasEnvironment', () => {
  it('defaults to development when unset', () => {
    expect(
      resolveAtlasEnvironment({
        NODE_ENV: undefined,
        ATLAS_ENV: undefined,
        VERCEL_ENV: undefined,
      }),
    ).toBe('development');
  });

  it('prefers ATLAS_ENV over platform defaults', () => {
    expect(
      resolveAtlasEnvironment({
        ATLAS_ENV: 'staging',
        VERCEL_ENV: 'production',
        NODE_ENV: 'development',
      }),
    ).toBe('staging');
  });

  it('maps VERCEL_ENV=preview to staging', () => {
    expect(
      resolveAtlasEnvironment({
        ATLAS_ENV: undefined,
        VERCEL_ENV: 'preview',
        NODE_ENV: 'development',
      }),
    ).toBe('staging');
  });

  it('maps VERCEL_ENV=production to production', () => {
    expect(
      resolveAtlasEnvironment({
        ATLAS_ENV: undefined,
        VERCEL_ENV: 'production',
        NODE_ENV: 'development',
      }),
    ).toBe('production');
  });

  it('maps NODE_ENV=test to test', () => {
    expect(
      resolveAtlasEnvironment({
        ATLAS_ENV: undefined,
        VERCEL_ENV: undefined,
        NODE_ENV: 'test',
      }),
    ).toBe('test');
  });

  it('maps ATLAS_ENV=test explicitly', () => {
    expect(
      resolveAtlasEnvironment({
        ATLAS_ENV: 'test',
        VERCEL_ENV: 'production',
        NODE_ENV: 'production',
      }),
    ).toBe('test');
  });
});
