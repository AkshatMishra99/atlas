import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Stop not found',
  robots: { index: false },
};

/** A stop that isn't on the map: one line back to the network. */
export default function NotFound(): ReactElement {
  return (
    <main className="relative flex min-h-svh items-center justify-center px-6 py-16">
      <div className="flex w-full max-w-lg flex-col gap-8">
        <div aria-hidden="true" className="flex items-center gap-0">
          <span className="h-1 flex-1 rounded-full bg-[var(--line-rest)]" />
          <span className="size-5 shrink-0 rounded-full border-[3px] border-[var(--line-rest)] bg-[var(--transit-station)]" />
          <span className="h-0 flex-1 border-t-4 border-dashed border-[var(--line-rest)]" />
        </div>

        <div className="flex flex-col gap-4">
          <p className="font-heading text-sm font-medium tracking-[0.2em] text-text-muted">404 · OUT OF SERVICE</p>
          <h1 className="font-heading text-[clamp(2.25rem,6vw,3.5rem)] font-semibold leading-[1] tracking-[-0.035em] text-text-primary">
            This stop isn&apos;t on the map
          </h1>
          <p className="max-w-[46ch] text-lg leading-relaxed text-text-secondary">
            The page you were looking for doesn&apos;t exist or has moved. The whole network starts from the home page.
          </p>
        </div>

        <Link
          className="inline-flex h-12 w-fit items-center rounded-md bg-accent-solid px-5 font-medium text-accent-contrast transition-colors duration-fast hover:bg-accent-solid-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary"
          href="/"
        >
          Back to the network
        </Link>
      </div>
    </main>
  );
}
