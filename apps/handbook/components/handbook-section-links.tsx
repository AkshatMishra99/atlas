import Link from 'next/link';
import type { ReactElement } from 'react';

import { Heading, Text } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { getHandbookHomeSections } from '../lib/handbook-content';

const sectionLinkClassName =
  'block rounded-md border border-border-subtle bg-surface-primary p-6 text-text-primary transition-colors duration-fast ease-standard hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-primary motion-reduce:transition-none';

export function HandbookSectionLinks(): ReactElement {
  const sections = getHandbookHomeSections();

  return (
    <nav aria-label="Handbook sections">
      <Stack as="ul" gap={4}>
        {sections.map((section) => (
          <li key={section.id}>
            <Link className={sectionLinkClassName} href={section.href}>
              <Stack gap={2}>
                <Heading level={2} variant="lg">
                  {section.title}
                </Heading>
                {section.description ? (
                  <Text variant="sm">{section.description}</Text>
                ) : null}
              </Stack>
            </Link>
          </li>
        ))}
      </Stack>
    </nav>
  );
}
