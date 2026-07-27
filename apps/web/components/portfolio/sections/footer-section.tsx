import type { ReactElement } from 'react';

import { Text } from '@atlas/ui';
import { Container, Section, Stack } from '@atlas/ui/layout';

interface FooterSectionProps {
  readonly name: string;
}

export function FooterSection({ name }: FooterSectionProps): ReactElement {
  const year = new Date().getFullYear();

  return (
    <Section as="footer" space="block">
      <Container padding={8} width="hero">
        <Stack align="center" gap={2}>
          <Text variant="sm">{name}</Text>
          <Text variant="xs">
            © {year} {name}. All rights reserved.
          </Text>
          <Text variant="xs">Built with Atlas</Text>
        </Stack>
      </Container>
    </Section>
  );
}
