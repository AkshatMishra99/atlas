import { z } from 'zod';

import { urlSchema } from '../validation/shared';

const clientEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: urlSchema.optional(),
});

export interface ClientEnv {
  readonly siteUrl: string | undefined;
}

export interface ClientEnvValidationOptions {
  readonly env?: NodeJS.ProcessEnv;
}

export function parseClientEnv(
  options: ClientEnvValidationOptions = {},
): ClientEnv {
  const env = options.env ?? process.env;
  const parsed = clientEnvSchema.safeParse(env);

  if (!parsed.success) {
    const formatted = parsed.error.issues
      .map((issue) => `- ${issue.path.join('.')}: ${issue.message}`)
      .join('\n');

    throw new Error(
      [
        'Invalid client environment configuration.',
        '',
        formatted,
        '',
        'Client variables must use the NEXT_PUBLIC_ prefix.',
        'See docs/environment.md.',
      ].join('\n'),
    );
  }

  return {
    siteUrl: parsed.data.NEXT_PUBLIC_SITE_URL,
  };
}

export function tryParseClientEnv(
  options: ClientEnvValidationOptions = {},
): ClientEnv | null {
  try {
    return parseClientEnv(options);
  } catch {
    return null;
  }
}

/**
 * Returns only browser-safe variables prefixed with NEXT_PUBLIC_.
 * Never expose server-only secrets through this helper.
 */
export function getPublicEnvSnapshot(
  env: NodeJS.ProcessEnv = process.env,
): Readonly<Record<string, string>> {
  return Object.fromEntries(
    Object.entries(env).filter(
      (entry): entry is [string, string] =>
        entry[0].startsWith('NEXT_PUBLIC_') && entry[1] !== undefined,
    ),
  );
}
