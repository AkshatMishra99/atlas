'use client';

import { useEffect, type ReactElement } from 'react';

import { Button } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

export default function GlobalError({
  error,
  reset,
}: {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}): ReactElement {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-background-primary text-text-primary">
        <main className="flex min-h-screen items-center justify-center px-6 py-16">
          <section
            aria-labelledby="error-heading"
            className="w-full max-w-lg rounded-2xl border border-border-subtle bg-background-secondary p-10 text-center shadow-sm"
          >
            <Stack align="center" gap={4}>
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-text-secondary">
                  Atlas Admin
                </p>
                <h1
                  className="mt-4 text-3xl font-semibold tracking-tight text-text-primary"
                  id="error-heading"
                >
                  Something went wrong
                </h1>
                <p className="mt-3 text-base text-text-secondary">
                  An unexpected error occurred. Please try again.
                </p>
              </div>
              <Button type="button" variant="secondary" onClick={reset}>
                Try again
              </Button>
            </Stack>
          </section>
        </main>
      </body>
    </html>
  );
}
