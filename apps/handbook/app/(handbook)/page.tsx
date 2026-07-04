import type { Metadata } from 'next';
import type { ReactElement } from 'react';

import { Heading, Text } from '@atlas/ui';
import { Stack } from '@atlas/ui/layout';

import { HandbookSectionLinks } from '../../components';
import {
  createHandbookSectionMetadata,
  getHandbookSectionById,
} from '../../lib/handbook-section';

const introduction = getHandbookSectionById('introduction');

export const metadata: Metadata = introduction
  ? createHandbookSectionMetadata(introduction)
  : {
      title: 'Atlas Handbook',
      description: 'Internal documentation for the Atlas design system.',
    };

export default function HomePage(): ReactElement {

  return (
    <Stack gap={16}>
      {introduction ? (
        <Stack as="header" gap={6}>
          <Heading level={1} variant="hero">
            {introduction.title}
          </Heading>
          {introduction.description ? (
            <Text variant="lg">{introduction.description}</Text>
          ) : null}
        </Stack>
      ) : null}

      <HandbookSectionLinks />
    </Stack>
  );
}
