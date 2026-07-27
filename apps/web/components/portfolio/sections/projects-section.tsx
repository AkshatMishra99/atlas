import type { ReactElement } from 'react';

import type { ProjectEntry, ProjectStatus } from '@atlas/content';
import { Badge, Link, Text } from '@atlas/ui';
import { Panel } from '@atlas/ui';
import { Cluster, Container, Grid, Section, Stack } from '@atlas/ui/layout';

import { SectionHeading } from '../section-heading';

interface ProjectsSectionProps {
  readonly projects: readonly ProjectEntry[];
}

const statusLabels: Record<ProjectStatus, string> = {
  active: 'Active',
  completed: 'Completed',
  archived: 'Archived',
};

const statusVariants: Record<
  ProjectStatus,
  'primary' | 'success' | 'neutral'
> = {
  active: 'primary',
  completed: 'success',
  archived: 'neutral',
};

interface ProjectLinkFieldProps {
  readonly label: string;
  readonly href?: string | undefined;
}

function ProjectLinkField({
  label,
  href,
}: ProjectLinkFieldProps): ReactElement {
  return (
    <Stack gap={1}>
      <Text variant="xs">{label}</Text>
      {href ? (
        <Link external href={href} variant="primary">
          {href.replace(/^https?:\/\//, '')}
        </Link>
      ) : (
        <Text variant="xs">Not available</Text>
      )}
    </Stack>
  );
}

export function ProjectsSection({
  projects,
}: ProjectsSectionProps): ReactElement {
  return (
    <Section
      aria-labelledby="projects-heading"
      className="scroll-mt-20"
      id="projects"
      space="section"
    >
      <Container padding={8} width="hero">
        <Stack gap={12}>
          <SectionHeading
            description="Production systems spanning government platforms, enterprise SaaS, and personal engineering projects."
            id="projects-heading"
            label="Projects"
            title="Things I've built"
          />

          <Grid columns={3} gap={6}>
            {projects.map((project) => (
              <Panel className="flex h-full flex-col" key={project.id}>
                <div
                  aria-hidden="true"
                  className="mx-4 mt-4 flex h-32 items-center justify-center rounded-lg border border-dashed border-border-subtle bg-surface-secondary"
                >
                  <Text variant="xs">Screenshot placeholder</Text>
                </div>

                <Panel.Header>
                  <Stack gap={2}>
                    <Cluster align="center" gap={2} justify="between">
                      <Panel.Title>{project.name}</Panel.Title>
                      <Badge
                        size="sm"
                        variant={statusVariants[project.status]}
                      >
                        {statusLabels[project.status]}
                      </Badge>
                    </Cluster>
                  </Stack>
                </Panel.Header>

                <Panel.Content className="flex-1">
                  <Stack gap={4}>
                    <Text variant="sm">{project.description}</Text>

                    <Stack gap={2}>
                      <Text variant="xs">Key contributions</Text>
                      <Stack as="ul" gap={1}>
                        {project.contributions.map((contribution) => (
                          <li key={contribution}>
                            <Text variant="xs">{contribution}</Text>
                          </li>
                        ))}
                      </Stack>
                    </Stack>

                    <Cluster gap={2}>
                      {project.technologies.map((tech) => (
                        <Badge key={tech} size="sm" variant="neutral">
                          {tech}
                        </Badge>
                      ))}
                    </Cluster>
                  </Stack>
                </Panel.Content>

                <Panel.Footer>
                  <Stack gap={4}>
                    <Grid columns={2} gap={4}>
                      <ProjectLinkField
                        href={project.githubUrl}
                        label="GitHub"
                      />
                      <ProjectLinkField href={project.demoUrl} label="Demo" />
                    </Grid>
                    {project.links && project.links.length > 0 ? (
                      <Cluster gap={4}>
                        {project.links.map((link) => (
                          <Link
                            external
                            href={link.href}
                            key={link.label}
                            variant="primary"
                          >
                            {link.label}
                          </Link>
                        ))}
                      </Cluster>
                    ) : null}
                  </Stack>
                </Panel.Footer>
              </Panel>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Section>
  );
}
