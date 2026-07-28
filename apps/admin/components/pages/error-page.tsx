import Link from 'next/link';
import type { ReactElement } from 'react';

import { Button } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

export function ErrorPage({
  title,
  description,
  actionLabel,
  actionHref,
}: {
  readonly title: string;
  readonly description: string;
  readonly actionLabel: string;
  readonly actionHref: string;
}): ReactElement {
  return (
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
              {title}
            </h1>
            <p className="mt-3 text-base text-text-secondary">{description}</p>
          </div>
          <Button asChild variant="secondary">
            <Link href={actionHref}>{actionLabel}</Link>
          </Button>
        </Stack>
      </section>
    </main>
  );
}
