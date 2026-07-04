import Link from 'next/link';

import { Heading, Text } from '@atlas/ui';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl space-y-6 p-8 md:p-12">
      <Heading level={1} variant="4xl">
        Atlas Handbook
      </Heading>
      <Text variant="lg">
        Internal documentation for the Atlas design system, engineering standards,
        and platform architecture.
      </Text>
      <nav aria-label="Handbook sections">
        <ul className="space-y-2">
          <li>
            <Link
              className="text-accent-primary underline-offset-4 hover:underline"
              href="/typography"
            >
              Typography
            </Link>
          </li>
        </ul>
      </nav>
    </main>
  );
}
