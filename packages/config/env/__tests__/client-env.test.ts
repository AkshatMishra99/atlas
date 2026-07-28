import { describe, expect, it } from 'vitest';

import {
  getPublicEnvSnapshot,
  parseClientEnv,
  tryParseClientEnv,
} from '../client/client-env';

describe('client environment helpers', () => {
  it('returns only NEXT_PUBLIC_ variables from the snapshot', () => {
    expect(
      getPublicEnvSnapshot({
        AUTH_SECRET: 'secret',
        NEXT_PUBLIC_SITE_URL: 'https://example.com',
        NEXT_PUBLIC_FEATURE_FLAG: 'true',
      }),
    ).toEqual({
      NEXT_PUBLIC_SITE_URL: 'https://example.com',
      NEXT_PUBLIC_FEATURE_FLAG: 'true',
    });
  });

  it('parses optional public site URL values', () => {
    expect(
      parseClientEnv({
        env: {
          NEXT_PUBLIC_SITE_URL: 'https://example.com',
        },
      }),
    ).toEqual({
      siteUrl: 'https://example.com',
    });
  });

  it('rejects invalid public URLs', () => {
    expect(() =>
      parseClientEnv({
        env: {
          NEXT_PUBLIC_SITE_URL: 'not-a-url',
        },
      }),
    ).toThrow(/Invalid client environment configuration/);
  });

  it('returns null when client validation fails in tryParseClientEnv', () => {
    expect(
      tryParseClientEnv({
        env: {
          NEXT_PUBLIC_SITE_URL: 'not-a-url',
        },
      }),
    ).toBeNull();
  });
});
