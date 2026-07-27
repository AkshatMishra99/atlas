import type { ReactElement } from 'react';

import type { ContactInfo } from '@atlas/content';
import { Button, Link, Text } from '@atlas/ui';
import { Panel } from '@atlas/ui';
import { Cluster, Container, Grid, Section, Stack } from '@atlas/ui/layout';

import { SectionHeading } from '../section-heading';

interface ContactSectionProps {
  readonly contact: ContactInfo;
}

interface ContactLinkProps {
  readonly label: string;
  readonly value: string;
  readonly href: string;
}

function ContactLink({
  label,
  value,
  href,
}: ContactLinkProps): ReactElement {
  return (
    <Stack gap={1}>
      <Text variant="xs">{label}</Text>
      <Link external href={href} variant="primary">
        {value}
      </Link>
    </Stack>
  );
}

export function ContactSection({ contact }: ContactSectionProps): ReactElement {
  return (
    <Section
      aria-labelledby="contact-heading"
      className="scroll-mt-20"
      id="contact"
      space="section"
    >
      <Container padding={8} width="hero">
        <Stack gap={12}>
          <SectionHeading
            description="Open to engineering leadership conversations, platform work, and impactful product teams."
            id="contact-heading"
            label="Contact"
            title="Let's connect"
          />

          <Grid columns={2} gap={8}>
            <Stack gap={6}>
              <Text variant="lg">
                The fastest way to reach me is by email. You can also find me on
                LinkedIn and GitHub.
              </Text>

              <Cluster gap={4}>
                <Button asChild size="lg" variant="primary">
                  <a download href={contact.resumeUrl}>
                    Download Resume
                  </a>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <a href={`mailto:${contact.email}`}>Send Email</a>
                </Button>
              </Cluster>
            </Stack>

            <Panel>
              <Panel.Header>
                <Panel.Title>Get in touch</Panel.Title>
              </Panel.Header>
              <Panel.Content>
                <Stack gap={6}>
                  <ContactLink
                    href={`mailto:${contact.email}`}
                    label="Email"
                    value={contact.email}
                  />
                  <ContactLink
                    href={contact.linkedin}
                    label="LinkedIn"
                    value="linkedin.com/in/akshat-mishra-9903"
                  />
                  <ContactLink
                    href={contact.github}
                    label="GitHub"
                    value="github.com/akshatmishra"
                  />
                </Stack>
              </Panel.Content>
            </Panel>
          </Grid>
        </Stack>
      </Container>
    </Section>
  );
}
