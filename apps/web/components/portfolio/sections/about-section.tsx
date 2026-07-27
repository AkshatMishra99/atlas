import type { ReactElement } from 'react';

import type { PortfolioProfile } from '@atlas/content';
import { Badge, MetricCard, Text } from '@atlas/ui';
import { Panel } from '@atlas/ui';
import { Cluster, Container, Grid, Section, Stack } from '@atlas/ui/layout';

import { SectionHeading } from '../section-heading';

interface AboutSectionProps {
  readonly profile: PortfolioProfile;
}

export function AboutSection({ profile }: AboutSectionProps): ReactElement {
  return (
    <Section
      aria-labelledby="about-heading"
      className="scroll-mt-20"
      id="about"
      space="section"
    >
      <Container padding={8} width="hero">
        <Stack gap={12}>
          <SectionHeading
            id="about-heading"
            label="About"
            title="Engineering with intent"
          />

          <Grid columns={3} gap={6}>
            <MetricCard
              description="Professional software development"
              label="Years of Experience"
              value={profile.yearsOfExperience}
            />
            <MetricCard
              description="Current employer"
              label="Company"
              value={profile.currentEmployer}
            />
            <MetricCard
              description="Open to remote opportunities"
              label="Location"
              value={profile.location}
            />
          </Grid>

          <Grid columns={2} gap={8}>
            <Stack gap={6}>
              <Text variant="lg">{profile.introduction}</Text>
              <Text variant="base">{profile.careerSummary}</Text>

              <Stack gap={4}>
                <Text variant="sm">
                  Currently working at{' '}
                  <span className="font-medium text-text-primary">
                    {profile.currentEmployer}
                  </span>
                </Text>
                <Text variant="sm">Based in {profile.location}</Text>
              </Stack>
            </Stack>

            <Panel>
              <Panel.Header>
                <Panel.Title>Career Highlights</Panel.Title>
              </Panel.Header>
              <Panel.Content>
                <Stack as="ul" gap={3}>
                  {profile.careerHighlights.map((highlight) => (
                    <li key={highlight}>
                      <Text variant="sm">{highlight}</Text>
                    </li>
                  ))}
                </Stack>
              </Panel.Content>
            </Panel>
          </Grid>

          <Stack gap={4}>
            <Text variant="sm">Core expertise</Text>
            <Cluster gap={2}>
              {profile.coreExpertise.map((item) => (
                <Badge key={item} size="sm" variant="primary">
                  {item}
                </Badge>
              ))}
            </Cluster>
          </Stack>

          <Stack gap={4}>
            <Text variant="sm">Technologies I work with</Text>
            <Cluster gap={2}>
              {profile.technologies.map((tech) => (
                <Badge key={tech} size="sm" variant="neutral">
                  {tech}
                </Badge>
              ))}
            </Cluster>
          </Stack>
        </Stack>
      </Container>
    </Section>
  );
}
