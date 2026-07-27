import type { ReactElement } from 'react';

import type { SkillCategory } from '@atlas/content';
import { Badge, Text } from '@atlas/ui';
import { Panel } from '@atlas/ui';
import { Cluster, Container, Grid, Section, Stack } from '@atlas/ui/layout';

import { SectionHeading } from '../section-heading';

interface SkillsSectionProps {
  readonly skills: readonly SkillCategory[];
}

export function SkillsSection({ skills }: SkillsSectionProps): ReactElement {
  return (
    <Section
      aria-labelledby="skills-heading"
      className="scroll-mt-20"
      id="skills"
      space="section"
    >
      <Container padding={8} width="hero">
        <Stack gap={12}>
          <SectionHeading
            description="Technologies and tools grouped by domain."
            id="skills-heading"
            label="Skills"
            title="Technical toolkit"
          />

          <Grid columns={2} gap={6}>
            {skills.map((category) => (
              <Panel key={category.id}>
                <Panel.Header>
                  <Panel.Title>{category.name}</Panel.Title>
                </Panel.Header>
                <Panel.Content>
                  <Cluster gap={2}>
                    {category.skills.map((skill) => (
                      <Badge key={skill} size="sm" variant="neutral">
                        {skill}
                      </Badge>
                    ))}
                  </Cluster>
                </Panel.Content>
              </Panel>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Section>
  );
}
