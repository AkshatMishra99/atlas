import type { Metadata } from 'next';
import { Suspense, type ReactElement } from 'react';

import { Stack } from '@atlas/ui/layout';

import { LoginForm } from '../../components/auth/login-form';

export const metadata: Metadata = {
  title: 'Sign in — Atlas Admin',
  description: 'Sign in to the Atlas administration platform.',
};

function LoginFormFallback(): ReactElement {
  return (
    <div
      aria-hidden="true"
      className="h-48 animate-pulse rounded-md bg-surface-hover"
    />
  );
}

export default function LoginPage(): ReactElement {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section
        aria-labelledby="login-heading"
        className="w-full max-w-md rounded-2xl border border-border-subtle bg-background-secondary p-8 shadow-sm"
      >
        <Stack gap={6}>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-text-secondary">
              Atlas Admin
            </p>
            <h1
              className="mt-3 text-3xl font-semibold tracking-tight text-text-primary"
              id="login-heading"
            >
              Sign in
            </h1>
            <p className="mt-2 text-sm text-text-secondary">
              Access the portfolio administration platform.
            </p>
          </div>

          <Suspense fallback={<LoginFormFallback />}>
            <LoginForm />
          </Suspense>
        </Stack>
      </section>
    </main>
  );
}
