import { betterAuth, type BetterAuthOptions } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';

import { getAuthConfig } from '../config';
import { prisma } from '../client';

type AuthInstance = ReturnType<typeof betterAuth>;

let authInstance: AuthInstance | undefined;

function buildAuthOptions(): BetterAuthOptions {
  const authConfig = getAuthConfig();

  return {
    appName: 'Atlas Admin',
    baseURL: authConfig.baseUrl,
    secret: authConfig.secret,
    database: prismaAdapter(prisma, {
      provider: 'postgresql',
    }),
    emailAndPassword: {
      enabled: true,
      disableSignUp: true,
      minPasswordLength: 8,
      maxPasswordLength: 128,
    },
    session: {
      expiresIn: 60 * 60 * 24 * 7,
      updateAge: 60 * 60 * 24,
      cookieCache: {
        enabled: true,
        maxAge: 5 * 60,
      },
    },
    trustedOrigins: [authConfig.baseUrl],
    disabledPaths: ['/sign-up/email'],
  };
}

export function getAuth(): AuthInstance {
  authInstance ??= betterAuth(buildAuthOptions());

  return authInstance;
}

export type AuthSession = AuthInstance['$Infer']['Session'];
